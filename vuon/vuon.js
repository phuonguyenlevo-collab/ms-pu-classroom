/* Máy tự gộp từ tools/vuon/ (node tools/vuon/build.js), đừng sửa thẳng file này */
/* Bộ vẽ vườn rau trái nhiều màu: cây, rau củ, đồ vật, người. Gốc (0,0) là chân. window.VE */
(function(){
const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const at=(x,y,k,s,x2)=>`<g transform="translate(${x} ${y}) scale(${x2?x2*k:k} ${k})">${s}</g>`;
const ro=(a,s,x=0,y=0)=>`<g transform="translate(${x} ${y}) rotate(${a|0})">${s}</g>`;
const day=h=>h.length===4?'#'+[...h.slice(1)].map(x=>x+x).join(''):h;const rgb=h=>[1,3,5].map(i=>parseInt(day(h).slice(i,i+2),16));
const mx=(a,b,k)=>'#'+rgb(a).map((v,i)=>Math.max(0,Math.min(255,Math.round(v*(1-k)+rgb(b)[i]*k))).toString(16).padStart(2,'0')).join('');
const L=(c,k=.3)=>mx(c,'#fff6d8',k),S=(c,k=.3)=>mx(c,'#3a1f3a',k);
/* màu có khối: tự đăng ký gradient */
const REG={};
const B=c=>{const id='vnb'+c.slice(1);REG[id]=REG[id]||`<radialGradient id="${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${L(c,.42)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${S(c,.34)}"/></radialGradient>`;return `url(#${id})`};
const H=c=>{const id='vnh'+c.slice(1);REG[id]=REG[id]||`<linearGradient id="${id}"><stop offset="0" stop-color="${L(c,.22)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${S(c,.26)}"/></linearGradient>`;return `url(#${id})`};
const W=c=>{const id='vnw'+c.slice(1);REG[id]=REG[id]||`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L(c,.25)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${S(c,.24)}"/></linearGradient>`;return `url(#${id})`};
const defs=()=>Object.values(REG).join('');
const GR=['#4f8f3a','#6aa843','#8cc152','#3c7a3f','#a5cf5e'];
/* lá: từ gốc đi lên */
const la=(h,w,c,v=1)=>`<path d="M0 0C${w*1.1} ${-h*.22} ${w*.9} ${-h*.72} 0 ${-h}C${-w*.9} ${-h*.72} ${-w*1.1} ${-h*.22} 0 0Z" fill="${B(c)}"/>`+(v?`<path d="M0 0V${-h*.88}M0 ${-h*.3}L${w*.5} ${-h*.5}M0 ${-h*.3}L${-w*.5} ${-h*.5}M0 ${-h*.52}L${w*.42} ${-h*.7}M0 ${-h*.52}L${-w*.42} ${-h*.7}" stroke="${L(c,.45)}" stroke-width="${Math.max(1,w*.07).toFixed(1)}" stroke-opacity=".65" fill="none"/>`:'');
const shade=(w,y=2)=>`<ellipse cy="${y}" rx="${w}" ry="${(w*.17).toFixed(1)}" fill="#2a1420" opacity=".28"/>`;
const hoa=(r,c,m='#f7c23c',n=6)=>N(n,i=>`<ellipse cy="${-r*.62}" rx="${r*.36}" ry="${r*.52}" transform="rotate(${i*360/n})" fill="${B(c)}"/>`)+`<circle r="${r*.3}" fill="${B(m)}"/>`;
const daiq=(r,c)=>`<g fill="${B(c)}">${N(5,i=>`<circle cy="${-r*.5}" r="${r*.46}" transform="rotate(${i*72})"/>`)}</g><circle r="${r*.22}" fill="#ffe37a"/>`;
const P={
 ca(seed=1,c='#e23b2e',h=170){const r=rng(seed);return shade(34)+`<path d="M3 0L1 ${-h-16}" stroke="#a9794a" stroke-width="6" stroke-linecap="round"/><path d="M0 0C-14 ${-h*.3} 14 ${-h*.6} 0 ${-h}" stroke="#4f8a3a" stroke-width="5" fill="none"/>`
  +N(17,i=>{const y=-14-i*(h-10)/17,d=i%2?1:-1;return ro(d*(58+r()*42),la(40+r()*15,14+r()*4,GR[(r()*4)|0]),d*2,y|0)})
  +N(9,i=>{const y=-26-i*(h-44)/9,x=(i%2?1:-1)*(9+r()*22),q=11+r()*5,cc=i>6?'#f08a35':i>7?'#9cc04a':c;return `<g transform="translate(${x|0} ${y|0})"><circle r="${q|0}" fill="${B(cc)}"/><path d="M0 ${-q+1}l-7-3M0 ${-q+1}l7-3M0 ${-q+1}l-4 5M0 ${-q+1}l4 5M0 ${-q+1}v-6" stroke="#3f7a32" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="${-q*.35}" cy="${-q*.3}" rx="${q*.24}" ry="${q*.16}" fill="#fff" opacity=".75"/></g>`})},
 bap(seed=1,c='#7fbf4a',v=0){const r=rng(seed);const o=v?'#8a4f9a':c;return shade(48)+N(9,i=>{const a=-100+i*25;return ro(a,`<path d="M0 0C30-8 36-44 20-56C12-64-12-64-20-56C-36-44-30-8 0 0Z" fill="${B(i%2?o:S(o,.12))}"/><path d="M0 0V-50M0-18L18-38M0-18L-18-38M0-32L12-50M0-32L-12-50" stroke="${L(o,.6)}" stroke-width="2.4" stroke-opacity=".8" fill="none"/>`,0,-14)})
  +`<circle cy="-30" r="25" fill="${B(L(o,.22))}"/><path d="M-22-28C-14-52 12-54 20-34C8-42-10-40-22-28ZM23-26C16-8-8-4-18-14C-4-12 14-16 23-26Z" fill="${B(L(o,.36))}"/><path d="M-14-36C-4-48 8-46 14-40M-4-12C0-28 6-36 12-40M-4-12C-8-24-12-30-18-32" stroke="#fffbe0" stroke-width="2" stroke-opacity=".7" fill="none"/>`},
 carot:(seed=1)=>{const r=rng(seed);return `<path d="M-11-3C-10-14 10-14 11-3C10 4 4 8 0 8S-10 4-11-3Z" fill="${B('#f0812a')}"/><path d="M-6-4h8M-2 1h8" stroke="#c45d14" stroke-width="1.6"/>`+N(7,i=>{const a=-54+i*18,h=38+r()*14;return ro(a,`<path d="M0 0Q3 ${-h/2} 0 ${-h}" stroke="#4f9238" stroke-width="2.6" fill="none"/>${N(5,k=>`<path d="M0 ${-h*.3-k*h*.15}l${9-k}-8M0 ${-h*.3-k*h*.15}l${k-9}-8" stroke="${GR[(i+k)%3]}" stroke-width="3.6" stroke-linecap="round"/>`)}`,0,-9)})},
 tim(seed=1){const r=rng(seed);return shade(42)+`<path d="M0 0Q-8-50 4-96M0-34Q24-56 34-70M0-28Q-24-46-34-58" stroke="#4a6b35" stroke-width="6" fill="none" stroke-linecap="round"/>`+N(11,i=>{const a=-105+i*21;return ro(a,la(50+r()*18,20+r()*4,GR[i%4]),0,-44-(i%3)*18)})
  +[[-26,-34,12],[22,-40,-8],[2,-18,4],[34,-20,-16]].map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-7-12C-12 0-17 14-13 25C-8 36 10 36 14 25C18 14 12 0 7-12Z" fill="${B('#6b2f86')}"/><path d="M-6 2Q-10 14-7 22" stroke="#e8c9f2" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/><path d="M-9-12Q0-24 9-12L6-4L2-10L-3-3L-6-10Z" fill="#5a9440"/><path d="M0-17v-9" stroke="#5a9440" stroke-width="4"/></g>`).join('')},
 ot(seed=1,c='#e0352b',c2='#f6b02c'){const r=rng(seed);return shade(38)+`<path d="M0 0Q4-50 0-90" stroke="#4a7a35" stroke-width="5" fill="none"/>`+N(14,i=>{const d=i%2?1:-1;return ro(d*(38+r()*72),la(40+r()*12,13,GR[(r()*4)|0]),0,-20-i*5)})
  +[[-24,-26,c],[20,-34,c],[2,-12,c2],[-14,-58,c2],[26,-64,c]].map(([x,y,k])=>`<g transform="translate(${x} ${y})"><path d="M-13-10C-20 4-14 18-7 21C-3 24-1 20 0 21S5 24 8 21C15 18 20 4 13-10C8-16-8-16-13-10Z" fill="${B(k)}"/><path d="M-7-8Q-11 4-7 14" stroke="#fff" stroke-width="3.6" stroke-linecap="round" fill="none" opacity=".6"/><path d="M0-12Q0-20 5-23" stroke="#4d8a37" stroke-width="5" stroke-linecap="round" fill="none"/></g>`).join('')},
 bi(seed=1,c='#f08a24',k=1){const r=rng(seed);return shade(66,0)+N(6,i=>{const a=-100+i*40;return ro(a,la2(46+r()*14,GR[i%4]),(i-2.5)*18,-8)})+`<g transform="scale(${k})"><g fill="${B(c)}"><ellipse cx="-34" cy="-34" rx="26" ry="33"/><ellipse cx="34" cy="-34" rx="26" ry="33"/><ellipse cx="-17" cy="-34" rx="25" ry="37"/><ellipse cx="17" cy="-34" rx="25" ry="37"/><ellipse cy="-33" rx="20" ry="38"/></g><path d="M-9-66C-24-50-24-18-9 1M9-66C24-50 24-18 9 1M-27-62C-44-46-44-20-28-4M27-62C44-46 44-20 28-4" stroke="${S(c,.4)}" stroke-width="2.4" stroke-opacity=".5" fill="none"/><path d="M-6-66C-6-78-14-84-10-88C0-88 6-78 7-67Z" fill="${H('#6f9a3c')}"/><path d="M-32-52Q-40-40-37-28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/></g><path d="M40-8q24 4 22-12t-14-6t4 12" stroke="#5a9440" stroke-width="3" fill="none"/>`},
 duong(h=200,c='#f9bf27',seed=1){return shade(20)+`<path d="M0 0Q8 ${-h/2} 0 ${-h}" stroke="${GR[0]}" stroke-width="7" fill="none"/>`+[[60,.28],[-62,.42],[56,.58],[-58,.7]].map(([a,t],i)=>ro(a,la(50,19,GR[i%3]),3,-h*t)).join('')+`<g transform="translate(0 ${-h})">${N(18,i=>`<path d="M0 0C9-14 8-34 0-42C-8-34-9-14 0 0Z" transform="rotate(${i*20+(i%2)*5}) scale(${i%2?1:.88})" fill="${B(i%2?c:S(c,.1))}"/>`)}<circle r="19" fill="${B('#7b4520')}"/>${N(14,i=>{const a=i*2.4,q=Math.sqrt(i/14)*15;return `<circle cx="${(Math.cos(a)*q)|0}" cy="${(Math.sin(a)*q)|0}" r="1.8" fill="#d99a45"/>`})}</g>`},
 dau(seed=1){const r=rng(seed);return shade(34)+N(9,i=>{const a=-88+i*22;return ro(a,la(32+r()*8,14,GR[i%3]),0,-6)})+[[-22,-10],[-4,-6],[17,-9],[6,-24],[-14,-27]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-10-7C-13 4-4 15 0 16C4 15 13 4 10-7C5-12-5-12-10-7Z" fill="${B('#e5303c')}"/><path d="M-10-8L-4-5L0-10L4-5L10-8L4-13H-4Z" fill="#5fa040"/><g fill="#ffe9a0"><circle cx="-4" cy="0" r="1.2"/><circle cx="4" cy="0" r="1.2"/><circle cy="6" r="1.2"/></g></g>`).join('')+at(-28,-34,1,hoa(8,'#ffffff','#f7c23c',5))+at(24,-32,1,hoa(8,'#ffffff','#f7c23c',5))},
 xa(seed=1,c='#b5dc62'){const r=rng(seed);return shade(36)+N(13,i=>{const a=-96+i*16;return ro(a,`<path d="M0 0C14-6 20-22 14-32C18-40 8-46 4-42C0-50-8-46-8-40C-18-40-18-28-14-22C-18-12-10-2 0 0Z" fill="${B(i%3?c:L(c,.3))}"/><path d="M0-2V-36" stroke="${L(c,.6)}" stroke-width="2"/>`,0,-6)})+`<g transform="translate(0 -16) scale(.8)">${N(7,i=>ro(-66+i*22,`<path d="M0 0C12-6 14-20 8-28C0-34-10-30-10-22C-14-12-8-2 0 0Z" fill="${B(L(c,.35))}"/>`))}</g>`},
 ngo(seed=1,h=210){const r=rng(seed);return shade(26)+`<path d="M0 0V${-h}" stroke="#6b9c3c" stroke-width="8"/>`+N(8,i=>{const d=i%2?1:-1,y=-h*(.16+i*.1);return `<path d="M0 ${y}C${d*22} ${y-46} ${d*52} ${y-40} ${d*72} ${y+4}C${d*46} ${y-22} ${d*24} ${y-16} 0 ${y+10}Z" fill="${B(GR[i%3])}"/>`})+[[14,-.46,16],[-13,-.6,-14]].map(([x,t,a])=>`<g transform="translate(${x} ${h*t}) rotate(${a})"><path d="M-10 6C-14-18-7-38 0-42C7-38 14-18 10 6Z" fill="${B('#f8c62e')}"/><path d="M-9-8h18M-10-16h20M-8-25h16M-4-38V4M4-38V4" stroke="#d6952a" stroke-width="1.4"/><path d="M-13 10C-20-8-12-22-7-28C-6-12-4 0 0 10ZM13 10C20-8 12-22 7-28C6-12 4 0 0 10Z" fill="${B('#8cc152')}"/></g>`).join('')+N(7,i=>`<path d="M0 ${-h}q${(i-3)*7}-20 ${(i-3)*11}-36" stroke="#dcb35a" stroke-width="4" fill="none" stroke-linecap="round"/>`)},
 thucq(h=230,c='#d6417f',seed=1){const r=rng(seed);return shade(20)+`<path d="M0 0Q-6 ${-h/2} 0 ${-h}" stroke="${GR[0]}" stroke-width="6" fill="none"/>`+N(6,i=>ro((i%2?1:-1)*(66+r()*20),la(36,18,GR[i%3]),0,-10-i*17))+N(9,i=>{const y=-h*.42-i*h*.065;return at(((i%2?1:-1)*(8+r()*5))|0,y|0,(1.15-i*.08).toFixed(2),`<circle r="15" fill="${B(i%3===1?L(c,.35):c)}"/>${N(5,k=>`<path d="M0 0V-13" transform="rotate(${k*72})" stroke="${S(c,.25)}" stroke-width="1.6" opacity=".6"/>`)}<circle r="4" fill="#ffe59a"/>`)})+N(3,i=>`<circle cx="${i%2?4:-3}" cy="${-h-3-i*8}" r="${5-i}" fill="#86b84e"/>`)},
 anh:(h=60,c='#e2362c')=>`<path d="M0 0Q${h*.1} ${-h/2} 0 ${-h}" stroke="#5a9440" stroke-width="3" fill="none"/>${ro(50,la(24,7,GR[1],0),1,-8)}<g transform="translate(0 ${-h})"><path d="M-19 0C-24-18-8-24 0-17C8-24 24-18 19 0C14 10-14 10-19 0Z" fill="${B(c)}"/><path d="M-13 3C-14-9 12-10 13 3C8 11-8 11-13 3Z" fill="${B(L(c,.2))}"/><circle cy="1" r="5" fill="#3a1f2e"/></g>`,
 tulip:(h=50,c='#f0617f')=>`<path d="M0 0V${-h}" stroke="#5a9440" stroke-width="4"/>${ro(-22,la(h*.8,7,GR[1],0))}${ro(24,la(h*.7,7,GR[2],0))}<g transform="translate(0 ${-h})"><path d="M-12-20L-5-13L0-24L5-13L12-20C17 0 8 6 0 6S-17 0-12-20Z" fill="${B(c)}"/><path d="M-6 3Q-6-8 0-22Q6-8 6 3Z" fill="${B(L(c,.25))}"/></g>`,
 cuc:(h=40,c='#ffffff',m)=>`<path d="M0 0Q-4 ${-h/2} 0 ${-h}" stroke="#5a9440" stroke-width="3" fill="none"/>${ro(46,la(18,6,GR[2],0),0,-8)}<g transform="translate(0 ${-h})">${hoa(17,c,m,9)}</g>`,
 oai:(h=60,c='#8f6bd0')=>N(5,i=>ro(-16+i*8,`<path d="M0 0V${-h}" stroke="#6f9f52" stroke-width="2.6"/>${N(7,k=>`<ellipse cx="${k%2?3:-3}" cy="${-h+k*5}" rx="4.6" ry="3.8" fill="${k%2?c:L(c,.35)}"/>`)}`)),
 co:(h=30,c='#6aa843')=>N(7,i=>ro(-39+i*13,`<path d="M-3 0Q-2 ${-h*.6} ${(i-3)} ${-h}Q3 ${-h*.5} 3 0Z" fill="${H(c)}"/>`)),
 cau(k,c){return `<g>${N(9,i=>ro(-80+i*20,la(26,11,GR[i%4],0),0,-6))}${N(8,i=>at([-26,-10,8,25,-18,0,17,2][i],[-18,-22,-20,-16,-34,-38,-33,-10][i],1,daiq(11,c[i%c.length])))}</g>`}
};
const la2=(h,c)=>`<path d="M0 0C${h*.3} ${-h*.05} ${h*.75} ${-h*.2} ${h*.55} ${-h*.5}C${h*.7} ${-h*.75} ${h*.4} ${-h*.95} ${h*.2} ${-h*.82}C${h*.05} ${-h*1.1} ${-h*.25} ${-h*1.05} ${-h*.25} ${-h*.82}C${-h*.6} ${-h*.9} ${-h*.72} ${-h*.6} ${-h*.52} ${-h*.45}C${-h*.7} ${-h*.15} ${-h*.3} 0 0 0Z" fill="${B(c)}"/><path d="M0 0V${-h*.85}M0 ${-h*.2}L${h*.45} ${-h*.45}M0 ${-h*.2}L${-h*.42} ${-h*.42}M0 ${-h*.4}L${h*.3} ${-h*.74}M0 ${-h*.4}L${-h*.3} ${-h*.74}" stroke="${L(c,.5)}" stroke-width="2" opacity=".7" fill="none"/>`;
/* cây ăn trái lớn, tán lá từng chiếc */
const cay=(w,h,th,o={})=>{const r=rng(o.seed||3),g=o.la||GR,wd=o.go||'#8a5a3a';let a='',f='';const n=o.n||210;
 for(let i=0;i<n;i++){const t=r()*6.283,q=Math.sqrt(i/n>.5?r():.5+r()*.5),x=Math.cos(t)*w*q*(1+.09*Math.sin(t*5)),y=Math.sin(t)*h*q*(1+.08*Math.cos(t*6)),up=(-y/h+1)/2;const c=g[Math.min(g.length-1,Math.max(0,(up*g.length+r()*1.6-.8)|0))];a+=ro(r()*360,la(26+r()*12,11,c,i>n*.6),x|0,y|0)}
 for(let i=0;i<(o.sl||16);i++){const k=i*2.4,q=Math.sqrt((i+.6)/(o.sl||16))*.86;f+=`<g transform="translate(${(Math.cos(k)*q*w)|0} ${(Math.sin(k)*q*h)|0}) scale(${o.kq||1})">${qua(o.qua||'#dc3b32')}</g>`}
 const T=th+h;return shade(w*.75,2)+`<path d="M-15 4C-6-${th*.5} -9-${th*.8} -12 ${-th-h*.3}H12C9 ${-th*.8} 7 ${-th*.5} 18 4Q0 10-15 4Z" fill="${H(wd)}"/><path d="M0 ${-th*.7}L${w*.4} ${-th-h*.5}M-2 ${-th*.8}L${-w*.4} ${-th-h*.45}" stroke="${wd}" stroke-width="10" stroke-linecap="round"/><path d="M-4-6Q2 ${-th*.5}-2 ${-th}M6-4Q6 ${-th*.4} 4 ${-th*.8}" stroke="${S(wd,.35)}" stroke-width="2.4" fill="none"/><g transform="translate(0 ${-T})"><ellipse rx="${w*.92}" ry="${h*.9}" fill="${g[0]}"/>${a}${f}</g>`};
const qua=c=>c==='anh'?`<path d="M-6 0Q-2-16 4-22Q8-12 8 2" stroke="#6b8f3a" stroke-width="2" fill="none"/><circle cx="-7" cy="5" r="8" fill="${B('#c81e3c')}"/><circle cx="9" cy="7" r="8" fill="${B('#dc2c48')}"/>`:c==='le'?`<path d="M0-18C8-18 7-6 12 2C16 14 8 20 0 20S-16 14-12 2C-7-6-8-18 0-18Z" fill="${B('#cfd84a')}"/><path d="M0-18v-8" stroke="#6b4a31" stroke-width="3"/>`:`<circle r="14" fill="${B(c)}"/><ellipse cx="-5" cy="-5" rx="4" ry="2.6" fill="#fff" opacity=".7" transform="rotate(-30)"/><path d="M0-12q1-8 5-10" stroke="#6b4a31" stroke-width="2.6" fill="none"/><path d="M2-14q9-8 15-3q-7 7-15 3" fill="#8cc152"/>`;
/* đồ vật */
const O={
 chau:(c='#d2714a',w=30,h=34)=>shade(w)+`<path d="M${-w*.72} 0L${-w} ${-h}H${w}L${w*.72} 0Q0 6 ${-w*.72} 0Z" fill="${H(c)}"/><rect x="${-w-4}" y="${-h-7}" width="${w*2+8}" height="12" rx="4" fill="${H(L(c,.12))}"/><ellipse cy="${-h-5}" rx="${w-1}" ry="3.6" fill="#4a2c22"/>`,
 go:(w,h,c='#c99659')=>shade(w*.55)+`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${W(c)}"/>${N(Math.round(h/15),i=>`<path d="M${-w/2} ${-h+(i+1)*15}H${w/2}" stroke="${S(c,.32)}" stroke-width="2.4"/><path d="M${-w/2+12} ${-h+8+i*15}q${w*.2}-5 ${w*.4} 0t${w*.35} 0" stroke="${L(c,.4)}" stroke-width="1.6" fill="none" opacity=".7"/>`)}<rect x="${-w/2-4}" y="${-h-5}" width="${w+8}" height="9" rx="3" fill="${W(L(c,.15))}"/>`,
 binh:(c='#f3bf2e')=>shade(30)+`<path d="M20-20L46-46" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M39-54L55-40L50-35L35-48Z" fill="${B(L(c,.2))}"/><path d="M-22-36C-48-34-42 0-20-5" stroke="${S(c,.1)}" stroke-width="6" fill="none"/><path d="M-24-40H20L24 0H-24Z" fill="${H(c)}"/><ellipse cy="-40" rx="22" ry="5" fill="${S(c,.35)}"/><path d="M-12-42C-10-60 12-60 14-42" stroke="${S(c,.1)}" stroke-width="5" fill="none"/>${at(0,-20,.8,daiq(11,'#e2476a'))}`,
 thung:(k,c='#c08a50')=>shade(50)+k+`<path d="M-46-36H46L42 0H-42Z" fill="${W(c)}"/><path d="M-45-24H45M-43-12H43" stroke="${S(c,.4)}" stroke-width="3"/><path d="M-38-36V0M38-36V0" stroke="${L(c,.25)}" stroke-width="6"/>`,
 o:c=>shade(40)+`<path d="M-34 0V-70H34V0Z" fill="${W(c)}"/><path d="M-34-22H34M-34-46H34" stroke="${S(c,.25)}" stroke-width="4"/><path d="M-44-70L0-96L44-70Z" fill="${W('#e2563f')}"/><path d="M-10-12h20" stroke="#3a1f2e" stroke-width="5" stroke-linecap="round"/><path d="M-10-36h20M-10-58h20" stroke="#3a1f2e" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
 cao:`<path d="M0 0L-10-150" stroke="#b98348" stroke-width="7" stroke-linecap="round"/>${N(7,i=>`<path d="M-1 0Q${(i-3)*7} 12 ${(i-3)*9} 34" stroke="#6f7f86" stroke-width="3.4" fill="none" stroke-linecap="round"/>`)}`,
 cuoc:`<path d="M0 0V-150" stroke="#b98348" stroke-width="7" stroke-linecap="round"/><path d="M-4-148H22Q26-140 22-134L-4-138Z" fill="#8a979c"/>`
};
/* tường đá */
const tuong=(x0,y0,w,h,c,seed)=>{const r=rng(seed);let s=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${W(c)}"/>`;for(let y=y0+6;y<y0+h-4;){const hh=22+r()*16;let x=x0-r()*60;while(x<x0+w){const ww=46+r()*70,k=r();s+=`<rect x="${x|0}" y="${y|0}" width="${(ww-5)|0}" height="${(hh-5)|0}" rx="${(6+r()*6)|0}" fill="${k<.33?L(c,.35):k<.6?mx(c,'#e9b98a',.22):k<.8?mx(c,'#ffffff',.3):S(c,.07)}" opacity="${(.45+r()*.45).toFixed(2)}"/>`;x+=ww}y+=hh}return s};
/* ---------- người (nhìn phải), chân có nhịp bước ---------- */
const chan=(x,c,g,y=-66)=>k=>`<g class="lg" style="--d:${k?'-.65s':'0s'};transform-origin:${x}px ${y}px"><path d="M${x-9} ${y}H${x+10}L${x+8}-10H${x-8}Z" fill="${H(k?S(c,.14):c)}"/><path d="M${x-9}-20H${x+8}V-6Q${x+24}-6 ${x+23} 2H${x-10}Z" fill="${H(g)}"/></g>`;
const mat=(x,y,o={})=>`<circle cx="${x+6}" cy="${y}" r="2.8" fill="#3a2420"/><circle cx="${x+20}" cy="${y}" r="2.6" fill="#3a2420"/><path d="M${x+2} ${y-9}q4-4 8-1M${x+17} ${y-10}q4-3 7 0" stroke="${o.may||'#7a4a34'}" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="${x+1}" cy="${y+9}" r="6" fill="#ee7f6c" opacity=".5"/><circle cx="${x+22}" cy="${y+9}" r="5" fill="#ee7f6c" opacity=".5"/>${o.cuoi===0?'':`<path d="M${x+8} ${y+11}q5 6 11 0" stroke="#a83c34" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}`;
const DA='#f7c8a0';
const NG={
 ong(o={}){const q=o.quan||'#4f9a72',a=o.ao||'#cfe2f2',m=o.mu||'#d9632f';const c=chan(0,q,'#6b4030');return shade(36,3)+c(1)+c(0)+`<g class="bb"><path d="M-14-128L-34-88L-22-82L-4-112Z" fill="${H(S(a,.14))}"/><path d="M-27-74C-34-108-24-138 0-138S32-108 26-74C22-56-22-56-27-74Z" fill="${B(a)}"/><path d="M-25-92C-26-70-24-58-18-54H18C25-58 27-72 25-92Q0-84-25-92Z" fill="${H(q)}"/><path d="M-14-92V-120Q0-126 14-120V-92Z" fill="${H(q)}"/><path d="M-14-118L-18-136M14-118L16-136" stroke="${q}" stroke-width="6"/><circle cx="-13" cy="-116" r="3" fill="#f7d04a"/><circle cx="13" cy="-116" r="3" fill="#f7d04a"/><rect x="-9" y="-108" width="18" height="16" rx="3" fill="${L(q,.25)}"/>`
  +`<circle cx="4" cy="-162" r="27" fill="${B(DA)}"/><path d="M-22-160C-28-176-18-186-8-184L-12-150Z" fill="#fffdf6"/>${mat(2,-166,{may:'#fffdf6',cuoi:0})}<ellipse cx="17" cy="-157" rx="8" ry="6.500" fill="${B('#ef9f80')}"/><path d="M14-151C4-160-10-150-15-139C-2-134 8-138 15-146C22-138 32-136 40-142C36-154 24-158 14-151Z" fill="#fffdf6"/><path d="M-36-178Q4-196 44-176Q48-168 40-167Q4-178-32-168Q-42-170-36-178Z" fill="${B(m)}"/><path d="M-20-178C-20-212 28-214 30-178Q4-188-20-178Z" fill="${B(m)}"/><path d="M-20-182Q4-192 30-181V-174Q4-184-20-175Z" fill="${S(m,.3)}"/>`
  +(o.tay||`<path d="M-4-126Q6-104 34-96" stroke="${a}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M-4-126Q6-104 34-96" stroke="${S(a,.2)}" stroke-width="1.500" fill="none" opacity=".5"/><circle cx="42" cy="-93" r="8" fill="${B(DA)}"/>`)+`</g>`},
 ba(o={}){const v=o.vay||'#8a4a9e',k=o.khan||'#e0333c',t=o.tap||'#ffe9b8';const c=chan(0,'#f1d9c0','#8a3f34',-40);const dt=N(22,i=>`<circle cx="${-26+(i*17)%54}" cy="${-34-(i*29)%84}" r="3.400" fill="${i%2?'#f6a5c0':'#ffe08a'}"/>`);return shade(38,3)+c(1)+c(0)+`<g class="bb"><path d="M-30-24C-34-70-28-128 0-130C28-128 36-70 34-24Q0-14-30-24Z" fill="${B(v)}"/>${dt}<path d="M4-96C24-98 32-60 32-32Q14-26 0-32C-4-60-4-84 4-96Z" fill="${B(t)}"/><path d="M-26-94Q0-86 28-96" stroke="${t}" stroke-width="6" fill="none"/><path d="M-30-24Q0-14 34-24" stroke="${L(v,.5)}" stroke-width="5" fill="none"/>`
  +`<circle cx="4" cy="-154" r="26" fill="${B(DA)}"/><path d="M-14-168Q6-178 26-168Q22-184 4-184T-14-168Z" fill="#fbf7f0"/>${mat(3,-155,{may:'#cfc6bb'})}<path d="M15-152q5 1 4 5" stroke="#d98a68" stroke-width="2.500" fill="none"/><path d="M-20-134C-36-152-28-188 4-186C20-186 32-176 32-168Q14-178-6-168Q-16-154-12-132Z" fill="${B(k)}"/><path d="M-16-134L-34-122L-22-138L-36-142Z" fill="${S(k,.12)}"/>${N(5,i=>`<circle cx="${[-18,-8,6,-22,18][i]}" cy="${[-164,-177,-180,-148,-177][i]}" r="2.600" fill="#fff"/>`)}`
  +(o.tay||`<g transform="translate(38 -66)"><path d="M-22-4C-22-34 22-34 22-4" stroke="#a9713c" stroke-width="5" fill="none"/>${o.gio||`<circle cx="-12" cy="-8" r="9" fill="${B('#e23b2e')}"/><circle cx="4" cy="-11" r="10" fill="${B('#f2982c')}"/><circle cx="15" cy="-6" r="8" fill="${B('#8cc152')}"/>`}<path d="M-26-6H26L20 20Q0 26-20 20Z" fill="${W('#cf9550')}"/><path d="M-24 2H24M-22 11H22M-12-6V21M0-6V22M12-6V21" stroke="#8f5a2a" stroke-width="2"/></g><path d="M-2-118Q8-92 36-94" stroke="${v}" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="41" cy="-95" r="7.500" fill="${B(DA)}"/>`)+`</g>`},
 trai(o={}){const a=o.ao||'#f6c022',q=o.quan||'#e8622c',t=o.toc||'#5a3220';const c=chan(0,'#f3c39c',o.ung||'#1f9aa0',-44);return shade(28,3)+c(1)+c(0)+`<g class="bb"><path d="M-20-64H22L22-34H4L1-46L-2-34H-20Z" fill="${H(q)}"/><path d="M-20-58C-24-84-16-106 0-106S26-84 22-58Q0-50-20-58Z" fill="${B(a)}"/><path d="M-20-72Q0-64 23-72" stroke="${L(a,.6)}" stroke-width="6" fill="none"/><circle cx="4" cy="-130" r="27" fill="${B(DA)}"/>${mat(5,-128)}<path d="M-22-116C-34-146-16-162 6-161C28-160 36-144 31-133C22-142 8-138 2-142C-4-130-12-136-14-116Z" fill="${B(t)}"/>`
  +(o.tay||`<path d="M0-96Q14-78 34-80" stroke="${a}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="40" cy="-80" r="7" fill="${B(DA)}"/>`)+`</g>`},
 gai(o={}){const v=o.vay||'#ef4f86',t=o.toc||'#e8782f',m=o.mu||'#f58fae';const c=chan(0,'#f3c39c',o.ung||'#e23b2e',-40);return shade(28,3)+c(1)+c(0)+`<g class="bb"><path d="M-26-32C-22-60-20-104 2-104S30-58 32-32Q2-22-26-32Z" fill="${B(v)}"/>${N(12,i=>`<circle cx="${-16+(i*13)%40}" cy="${-38-(i*19)%52}" r="3" fill="#fff" opacity=".85"/>`)}<path d="M-20-118C-38-116-36-92-26-86C-22-94-16-100-12-108Z" fill="${B(t)}"/><circle cx="4" cy="-128" r="26" fill="${B(DA)}"/>${mat(5,-126)}<path d="M-22-120C-26-146-6-156 8-154C24-153 32-142 29-134C16-144 0-140-8-130C-12-126-16-122-22-120Z" fill="${B(t)}"/><path d="M-36-140Q4-158 42-138Q46-131 38-130Q4-142-32-130Q-42-132-36-140Z" fill="${B(m)}"/><path d="M-18-141C-16-172 24-172 27-140Q4-150-18-141Z" fill="${B(m)}"/><path d="M-18-144Q4-154 27-143V-136Q4-146-18-137Z" fill="#fff2b8"/>`
  +(o.tay||`<path d="M2-94Q16-84 34-92" stroke="${v}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="40" cy="-94" r="7" fill="${B(DA)}"/>`)+`</g>`}
};
const xecut=(c='#7fb83a',k='')=>shade(70,4)+`<g><path d="M-30-46L-94-92M-34-34L-46 0" stroke="${H('#a9713c')}" stroke-width="7" stroke-linecap="round"/><path d="M-30-46L-94-92" stroke="#a9713c" stroke-width="7" stroke-linecap="round"/><path d="M-34-34L-44 0" stroke="#7d5230" stroke-width="7" stroke-linecap="round"/>${k}<path d="M-56-58H62L42-20H-34Z" fill="${W(c)}"/><path d="M-50-48H56M-44-36H50" stroke="${S(c,.35)}" stroke-width="2.600"/><path d="M-60-59H66" stroke="${L(c,.35)}" stroke-width="7" stroke-linecap="round"/><g class="wh" style="transform-origin:46px -17px"><circle cx="46" cy="-17" r="18" fill="none" stroke="#6b4030" stroke-width="7"/><path d="M46-33V-1M30-17H62M35-28L57-6M57-28L35-6" stroke="#a9713c" stroke-width="3.400"/><circle cx="46" cy="-17" r="5" fill="#e8622c"/></g></g>`;
const dong={
 nhim:shade(26)+`<path d="M-28-4C-34-30-6-42 12-28C20-22 24-12 34-8C34 0 26 2 18 2H-20Z" fill="${B('#7a5238')}"/>${N(26,i=>{const x=-26+(i%9)*5,y=-8-((i/9)|0)*9;return `<path d="M${x} ${y}l-6-8" stroke="${i%2?'#d9b78a':'#4a2e22'}" stroke-width="2.400" stroke-linecap="round"/>`})}<path d="M12-20C22-22 26-12 36-7C34 2 22 3 12 1Z" fill="${B('#f0cda0')}"/><circle cx="35" cy="-7" r="3.600" fill="#3a2420"/><circle cx="23" cy="-11" r="2.300" fill="#3a2420"/>`,
 chim:(c='#e2432f',b='#f6a24a')=>`<path d="M-3-6V0M4-6V0" stroke="#8a5a3a" stroke-width="2.400"/><path d="M-34-18L-12-22C-8-36 14-40 20-26L30-23L20-19C18-6-6-2-14-12Z" fill="${B(c)}"/><path d="M4-6C-6-4-12-8-13-12C-2-14 8-16 19-19C17-10 12-7 4-6Z" fill="${B(b)}"/><path d="M-26-19C-16-28-2-26 4-18C-6-12-18-14-26-19Z" fill="${S(c,.3)}"/><path d="M20-27L30-23L20-20Z" fill="#f4b12f"/><circle cx="13" cy="-27" r="2.300" fill="#2b1a18"/>`,
 meo:(c='#ecd9bd',d='#b98a5c')=>shade(28)+`<g class="duoi"><path d="M14-6C42-4 46-26 36-40" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M39-34L36-41" stroke="${d}" stroke-width="9" stroke-linecap="round"/></g><path d="M-19 0C-26-34-10-52 4-50C20-48 24-20 20 0Z" fill="${B(c)}"/><path d="M12-38l8 3M14-28l8 2M15-18l7 1" stroke="${d}" stroke-width="4" stroke-linecap="round"/><path d="M-22-82L-19-58L-5-68ZM20-82L16-58L3-68Z" fill="${B(c)}"/><ellipse cx="-1" cy="-60" rx="22" ry="18" fill="${B(c)}"/><path d="M-1-77v8M-8-76l1 7M6-76l-1 7" stroke="${d}" stroke-width="3.400" stroke-linecap="round"/><ellipse cx="-9" cy="-61" rx="3" ry="4" fill="#33402a"/><ellipse cx="7" cy="-61" rx="3" ry="4" fill="#33402a"/><path d="M-4-54h6l-3 4z" fill="#e2707a"/><path d="M-1-50q-4 5-8 2M-1-50q4 5 8 2M-26-56l12 2M-26-50l12-1M24-56l-12 2M24-50l-12-1" stroke="#7a5a42" stroke-width="1.700" fill="none"/><path d="M-9 0V-14M3 0V-14" stroke="${d}" stroke-width="2" opacity=".5"/><path class="dtet" d="M-17-44Q0-34 18-44L18-36Q0-26-17-36Z" fill="#d8392f"/>`,
 ga:(c='#fff6e6')=>shade(26)+`<path d="M-4-8V0M7-8V0" stroke="#e39a2e" stroke-width="3.500"/><path d="M-38-46C-30-32-18-34-6-34C4-36 8-46 10-56C13-70 34-66 31-50C31-22 20-6 2-6C-22-6-38-22-38-46Z" fill="${B(c)}"/><path d="M-22-28C-10-36 8-30 8-20C0-10-16-12-22-28Z" fill="${S(c,.16)}"/><path d="M12-64q0-10 6-5q3-9 7-1q7-3 4 7z" fill="${B('#e2342c')}"/><path d="M30-56l11 5l-11 4z" fill="#f4a52f"/><path d="M28-47q5 8-1 10q-4-4 1-10" fill="#e2342c"/><circle cx="23" cy="-55" r="2.500" fill="#2b1a18"/>`
};
window.VE={N,rng,at,ro,mx,L,S,B,H,W,defs,GR,la,la2,shade,hoa,daiq,P,cay,qua,O,tuong,NG,xecut,dong};
})();

/* Lớp động + bảng màu của 4 vườn: rau (hè), thu (bí), tao, cam. Ảnh nền 4 lớp webp dựng bằng dung.js. window.CH */
(function(){
let GOC='';
const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const at=(x,y,k,s,x2)=>`<g transform="translate(${x} ${y}) scale(${x2?x2*k:k} ${k})">${s}</g>`;
const T=(id,x,y,w,h,e)=>window.TET?TET.U(id,x,y,w,h,e):'';
const PAL={};
/* 4 vườn, 2 cặp. ui = [giấy, chữ, chữ phụ, nhấn, nền nhạt, viền], a2 = màu nút phụ, con = con vật */
const nT=['#1f2147','#43416f','#8d6f8f'],nX=['#152544','#2c4a68','#5d8387'],wd=['#b98d68','#94694a'],xanh=['#5f9a4c','#7bb45e','#9ccb77','#bfe096'];
const GD={
 rau:{k:'rau',ten:'Vườn rau mùa hè',cap:'Vườn rau',nhac:'n-vuon',tn:'tn-vuon',sky:['#8fd0ea','#d3eef0','#fff6dc'],nsky:nX,h:['#d9ecae','#bfe08a','#97cc62','#77b548','#5a9a3c'],leaf:xanh,wood:wd,roi:['#6aa843','#f7b52c','#ef5f94','#8cc152','#e2562f','#ffffff'],ui:['#fdf8ea','#3a3022','#6d5f49','#b93a28','#e3f1e6','#cfe3d2'],a2:'#1f7f78',con:'meo'},
 thu:{k:'rau',ten:'Vườn bí mùa thu',cap:'Vườn rau',nhac:'n-lang',tn:'tn-dong',sky:['#8fc9e2','#fbe9c9','#ffd9a4'],nsky:nT,h:['#f1dc9a','#e6c86c','#cfb24e','#a9a344','#86893a'],leaf:['#a83a2a','#d9602c','#f0962e','#f8c645'],wood:wd,roi:['#d9602c','#f0962e','#f8c645','#c8364a','#a83a2a','#f7b52c'],ui:['#fdf5e6','#43301f','#75593f','#1d6f87','#fbe6c4','#eed2a2'],a2:'#c4571a',con:'nhim'},
 tao:{k:'trai',ten:'Vườn táo',cap:'Vườn trái cây',nhac:'n-dong',tn:'tn-dong',sky:['#86cbef','#d6f0f7','#fffbe6'],nsky:nX,h:['#cfe6a0','#b4db7f','#93c95b','#76b547','#5b9b3c'],leaf:['#4f8a55','#6ba56b','#8fc18a','#b8dcae'],wood:wd,roi:['#f7aec4','#ffffff','#8cc152','#6aa843','#ef8fae','#e2562f'],ui:['#fbfaf0','#2f3a26','#5f6b50','#bd3228','#e2f0fa','#c8deec'],a2:'#23719c',con:'ga'},
 cam:{k:'trai',ten:'Vườn cam quýt',cap:'Vườn trái cây',nhac:'n-nang',tn:'tn-dong',sky:['#9adbe2','#fdf0c4','#ffd9a8'],nsky:nT,h:['#e6e294','#cfd46a','#b0c652','#90b445','#6f9a3a'],leaf:xanh,wood:wd,roi:['#ffffff','#f7902a','#f7c62e','#8cc152','#ffd9b0','#ef5f94'],ui:['#fffaea','#3c3620','#6e6545','#0f7770','#ffeac2','#f0d49a'],a2:'#c4571a',con:'chim'}};
for(const k in GD)PAL[k]=GD[k];
/* ---------- bộ phận dùng chung ---------- */
const cloud=(x,y,k,o=.9)=>`<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><path d="M-90 20C-112 20-112-10-84-10C-84-38-46-46-32-26C-16-58 38-54 42-18C62-34 92-18 84 2C104 2 104 20 88 20Z" fill="#fff"/></g>`;
const crown=(P,w,h,seed,n=1)=>{const r=rng(seed),L=P.leaf;let a='',b='',c='',d='';const M=Math.round(16*n);
 for(let i=0;i<M;i++){const t=i/M*6.283,q=.62+r()*.2,x=Math.cos(t)*w*q,y=Math.sin(t)*h*q,s=(h*.34)*(0.8+r()*.4);a+=`<circle cx="${x|0}" cy="${y|0}" r="${s|0}"/>`;if(y<h*.42)b+=`<circle cx="${(x*.9-6)|0}" cy="${(y*.92-h*.09)|0}" r="${(s*.8)|0}"/>`;if(y<h*.05)c+=`<circle cx="${(x*.8-10)|0}" cy="${(y*.86-h*.12)|0}" r="${(s*.55)|0}"/>`}
 for(let i=0;i<46*n;i++){const t=r()*6.283,q=Math.sqrt(r())*.92,x=Math.cos(t)*w*q,y=Math.sin(t)*h*q;d+=`<ellipse cx="${x|0}" cy="${y|0}" rx="${(h*.045).toFixed(1)}" ry="${(h*.022).toFixed(1)}" transform="rotate(${(r()*90-60)|0} ${x|0} ${y|0})" fill="${L[y<0?3:(i%2?2:1)]}" opacity=".8"/>`}
 return `<g fill="${L[0]}"><ellipse rx="${w*.76}" ry="${h*.76}"/>${a}</g><g fill="${L[1]}"><ellipse cy="${-h*.12}" rx="${w*.66}" ry="${h*.6}"/>${b}</g><g fill="${L[2]}">${c}</g>${d}`};
const tulip=(c,h=34)=>`<path d="M0 0V${-h}" stroke="#5f9a5c" stroke-width="3"/><path d="M0-2C-14-10-14-22-12-28C-4-20 0-12 0-2C2-12 6-18 13-24C13-14 9-6 0-2Z" fill="#79ab6b"/><path d="M-9 ${-h-16}L-4 ${-h-10}L0 ${-h-18}L4 ${-h-10}L9 ${-h-16}C12 ${-h} 6 ${-h+3} 0 ${-h+3}S-12 ${-h}-9 ${-h-16}Z" fill="${c}"/>`;
/* cừu: thân bông, có khăn đỏ khi Tết */
const butter=(c,k)=>`<g class="fly" style="--d:${k}s"><g class="flap"><path d="M0 0C-4-14-20-16-18-4C-17 4-6 5 0 0C-8 4-12 14-5 14C0 14 1 6 0 0Z" fill="${c}"/><path d="M0 0C4-14 20-16 18-4C17 4 6 5 0 0C8 4 12 14 5 14C0 14-1 6 0 0Z" fill="${c}"/></g><path d="M0-5V8" stroke="#5a4a45" stroke-width="2.200" stroke-linecap="round"/></g>`;
const bird='<path d="M-14-4Q-7-12 0-2Q7-12 14-4" stroke="#6d8a92" stroke-width="3" fill="none" stroke-linecap="round"/>';
const ga=c=>`<ellipse cy="1" rx="24" ry="4" fill="#2f5a2c" opacity=".16"/><path d="M-4-8V0M6-8V0" stroke="#e39a45" stroke-width="3" stroke-linecap="round"/><path d="M-34-40C-30-28-20-30-8-30C4-30 8-40 10-50C12-62 30-60 28-46C28-20 20-6 2-6C-20-6-34-20-34-40Z" fill="${c[0]}"/><path d="M-20-24C-10-32 6-28 8-18C0-8-14-10-20-24Z" fill="#000" opacity=".09"/><path d="M12-58q0-9 5-5q3-8 6-1q6-3 4 6z" fill="${c[1]}"/><path d="M27-50L37-46L27-43Z" fill="#f0a53c"/><path d="M26-42q4 7-1 9q-4-3 1-9" fill="${c[1]}"/><circle cx="21" cy="-49" r="2.200" fill="#2b2320"/><path class="dtet" d="M8-40Q18-32 28-36L27-29Q16-25 7-32Z" fill="#d8392f"/>`;
const sen=(c,k=1,c2='#fff')=>`<g transform="scale(${k})"><path d="M-22-4C-26-18-14-22-8-20L0-4ZM22-4C26-18 14-22 8-20L0-4Z" fill="${c2}" opacity=".9"/><path d="M-15-3C-20-24-8-30-4-30L0-3ZM15-3C20-24 8-30 4-30L0-3Z" fill="${c}"/><path d="M-9-3C-10-24-2-34 0-36C2-34 10-24 9-3Q0 2-9-3Z" fill="${c}"/><path d="M-5-3C-5-18-1-26 0-28C1-26 5-18 5-3Z" fill="#fff" opacity=".35"/></g>`;
const carot='<path d="M0-4Q-12-18-14-26Q-4-20 0-6Q-3-22 0-32Q5-20 1-6Q6-20 15-24Q10-12 0-4Z" fill="#6db35a"/><path d="M-6-5H6L4 1H-4Z" fill="#f2883a"/>';
/* ---------- đồ Tết ---------- */
const lant=(x,y,k=1)=>`<g class="sw" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}v${8*k}" stroke="#8f2a22" stroke-width="${2*k}"/><g transform="translate(${x} ${y+8*k}) scale(${k})"><rect x="-9" width="18" height="5" rx="2" fill="#f0b83c"/><ellipse cy="19" rx="19" ry="15" fill="#dd4034"/><path d="M0 4V34M-10 7Q-17 19-10 31M10 7Q17 19 10 31" stroke="#f58b6a" stroke-width="2" fill="none"/><rect x="-9" y="33" width="18" height="5" rx="2" fill="#f0b83c"/><path d="M0 38V54M-4 38V50M4 38V50" stroke="#f0b83c" stroke-width="2"/></g></g>`;
const lantGlow=(x,y,k=1)=>`<circle cx="${x}" cy="${y+27*k}" r="${46*k}" fill="url(#vngr)"/>`;
const strung=(x0,y0,x1,y1,n,sag,k)=>{const p=i=>{const t=i/(n+1);return[x0+(x1-x0)*t,y0+(y1-y0)*t+sag*4*t*(1-t)]};return{s:`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+sag*2} ${x1} ${y1}" stroke="#8a6242" stroke-width="3" fill="none"/>`+N(n,i=>lant(...p(i+1).map(Math.round),k)),g:N(n,i=>lantGlow(...p(i+1).map(Math.round),k))}};
const mai=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/10})">${N(5,i=>`<circle cy="-5.500" r="4.800" transform="rotate(${i*72})" fill="#ffcb2e"/>`)}<circle r="2.600" fill="#e88a1a"/></g>`;
const maiOn=(seed,n,cx,cy,w,h,r0=8)=>{const r=rng(seed);return N(n,()=>{const t=r()*6.283,q=Math.sqrt(r());return mai((cx+Math.cos(t)*w*q)|0,(cy+Math.sin(t)*h*q)|0,r0+r()*r0*.7)})};
const neu=(h=250)=>`<path d="M0 0Q4 ${-h*.6} 14 ${-h}Q22 ${-h-34} 52 ${-h-30}" stroke="#7ea04a" stroke-width="7" fill="none" stroke-linecap="round"/>${N(5,i=>`<path d="M${1+i*2.500} ${-h*.18*(i+1)}h8" stroke="#5d7d33" stroke-width="3"/>`)}<path d="M50 ${-h-32}q20-6 30 6q-16 6-30-6M44 ${-h-32}q8-18 24-16q-6 14-24 16" fill="#8dbb58"/><path d="M50 ${-h-29}v12" stroke="#8f2a22" stroke-width="2"/><g class="sw" style="transform-origin:50px ${-h-20}px"><rect x="34" y="${-h-18}" width="32" height="104" rx="3" fill="#d8392f"/><rect x="38" y="${-h-14}" width="24" height="96" rx="2" fill="none" stroke="#ffd257" stroke-width="2"/>${['Chúc','mừng','năm','mới'].map((w,i)=>`<text x="50" y="${-h+8+i*21}" text-anchor="middle" font-size="12" font-weight="800" fill="#ffe08a">${w}</text>`).join('')}<path d="M34 ${-h+86}l8 10l8-10l8 10l8-10z" fill="#ffd257"/></g>`;
const fire=(x,y,c,R)=>`<g class="fw" style="transform-origin:${x}px ${y}px;--d:${(x%7)*.5}s">${N(16,i=>{const a=i/16*6.283,q=i%2?1:.7;return `<path d="M${(x+Math.cos(a)*R*.3)|0} ${(y+Math.sin(a)*R*.3)|0}L${(x+Math.cos(a)*R*q)|0} ${(y+Math.sin(a)*R*q)|0}" stroke="${c[i%2]}" stroke-width="4" stroke-linecap="round"/>`})}</g>`;
const DEF=(id,P)=>`<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset=".4" stop-color="${P[1]}"/><stop offset=".68" stop-color="${P[2]}"/></linearGradient></defs>`;
const sv=(vb,s,c,pr='xMidYMax slice')=>`<svg class="${c}" viewBox="${vb}" preserveAspectRatio="${pr}" aria-hidden="true">${s}</svg>`;
const GR=`<defs><radialGradient id="vngl"><stop offset="0" stop-color="#ffdf8c" stop-opacity=".75"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient><radialGradient id="vnqg"><stop offset="0" stop-color="#fff0b4"/><stop offset=".35" stop-color="#ffe09a" stop-opacity=".95"/><stop offset=".7" stop-color="#e0a878" stop-opacity=".45"/><stop offset="1" stop-color="#6a5a80" stop-opacity="0"/></radialGradient><radialGradient id="vngr"><stop offset="0" stop-color="#ffb25a" stop-opacity=".85"/><stop offset="1" stop-color="#ff6a3c" stop-opacity="0"/></radialGradient></defs>`;

const V=window.VE,VP=V.P,NG=V.NG,DG=V.dong;
/* ---------- lớp động: người đi lại, gió, lá rơi ---------- */
const di=(y,k,a,b,t,d,s)=>`<g class="${s.includes('data-ng')?'ngay':''}" transform="translate(0 ${y})"><g class="wk" style="--a:${a}px;--b:${b}px;--t:${t}s;--d:${d}s"><g transform="scale(${k})">${s}</g></g></g>`;
const lay=(x,y,k,s,i=0,g=1)=>at(x,y,k,`<g class="lay" style="--d:${-i*.7}s;--g:${g}">${s}</g>`);
const chongchong=(cs)=>`<path d="M0 0V-92" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/><g transform="translate(0 -92)"><g class="cc">${N(4,i=>`<path d="M0 0C4-14 22-26 30-14L0 0L18-30C6-34-4-22 0 0Z" transform="rotate(${i*90})" fill="${cs[i%cs.length]}"/>`)}<circle r="4.500" fill="#fffaf0"/></g></g>`;
const LA={rau:'M0-11C9-7 8 7 0 11C-8 7-9-7 0-11Z',thu:'M0-14L3-7L9-10L8-3L14-2L8 3L9 8L2 6L0 14L-2 6L-9 8L-8 3L-14-2L-8-3L-9-10L-3-7Z'};
const roi=(id,P)=>N(18,i=>{const x=(i*331)%1750+40,k=(.8+((i*7)%5)*.14).toFixed(2);return `<g class="roi-g" transform="translate(${x} -30)"><g class="roi" style="--t:${13+i*5%11}s;--d:${-i*2.3}s;--x:${-150-(i*67)%230}px"><g class="ne"><g class="lat" style="--d:${-i*.6}s"><path transform="scale(${k})" d="${LA[id]||LA.rau}" fill="${P.roi[i%P.roi.length]}"/></g></g></g></g>`});
const gio=`<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round">${[[180,330,0],[620,520,3],[90,640,6.5],[900,300,9]].map(([x,y,d])=>`<path class="gio" style="--d:${d}s" pathLength="100" d="M${x+520} ${y}C${x+380} ${y-34} ${x+250} ${y+30} ${x+120} ${y}S${x+20} ${y-40} ${x+50} ${y-46}S${x+84} ${y-14} ${x+44} ${y-14}"/>`).join('')}</g>`;
/* người bấm được: dừng lại, vẫy tay (nhóm .vay), nói lời chào. Buổi tối ẩn hết (.nguoi) */
const VAI={ong:[-16,-122,17,'#cfe2f2',-190,1],ba:[-14,-116,16,'#8a4a9e',-178,1],trai:[-12,-92,13,'#f6c022',-150,1],gai:[-12,-92,13,'#ef4f86',-150,1]},TEN={ong:'Ông nông dân',ba:'Bà nông dân',trai:'Bạn trai',gai:'Bạn gái'};
const nguoi=(w,o={})=>{const[x,y,k,c,h]=VAI[w],m=o.ao||o.vay||c;return `<g class="nguoi" data-ng="${w}" role="button" tabindex="0" aria-label="${TEN[w]}, bấm để chào"><rect x="-46" y="${h-14}" width="104" height="${-h+20}" fill="transparent" stroke="none"/><g class="vay" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}Q${x-22} ${y-10} ${x-30} ${y-46}" stroke="${m}" stroke-width="${k}" stroke-linecap="round" fill="none"/><circle cx="${x-32}" cy="${y-56}" r="8.500" fill="#f7c8a0"/><path d="M${x-37} ${y-62}l-4-7M${x-32} ${y-64}v-8M${x-27} ${y-62}l4-7" stroke="#f7c8a0" stroke-width="4.500" stroke-linecap="round"/></g>${NG[w](o)}</g>`};
const thu=(t,s)=>`<g class="thu" data-thu="${t}"><rect x="-44" y="-80" width="92" height="86" fill="transparent"/>${s}</g>`;
const NGUOI={
 rau:{sau:()=>di(592,.76,-150,1240,64,-13,nguoi('ba'))+di(596,.74,1240,-200,58,-19,nguoi('gai')),giua:()=>di(738,.98,-260,1300,56,-9,nguoi('ong')+`<g transform="translate(112 0)">${V.xecut('#7fb83a',at(-10,-52,.5,VP.bi(1))+at(30,-54,.6,VP.bap(2)))}</g>`),dung:()=>at(420,820,.92,nguoi('trai',{tay:tuoi('#22a0a8','#f6c022')}))},
 thu:{sau:()=>di(592,.76,-150,1240,60,-13,nguoi('gai',{vay:'#3f9fb5',mu:'#f7c62e',toc:'#7a3f24',ung:'#8a4f2a'}))+di(596,.74,1240,-200,66,-19,nguoi('ong',{quan:'#3f6fa0',ao:'#e2563f',mu:'#e8c25a',tay:`<g transform="translate(26 -96) rotate(24)">${V.O.cao}</g><path d="M-4-126Q6-104 26-98" stroke="#e2563f" stroke-width="17" stroke-linecap="round" fill="none"/><circle cx="30" cy="-97" r="8" fill="#f7c8a0"/>`})),giua:()=>di(738,.98,-260,1300,58,-9,nguoi('ba',{vay:'#b8452f',khan:'#2f8f9f',tap:'#ffe08a',tay:`<path d="M-2-118Q8-92 32-90" stroke="#b8452f" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="36" cy="-90" r="7.500" fill="#f7c8a0"/>`})+`<g transform="translate(126 0)">${V.xecut('#3a9bb3',at(-14,-50,.62,VP.bi(1,'#f08124'))+at(28,-50,.55,VP.bi(2,'#f3b52e')))}</g>`),dung:()=>at(420,820,.92,nguoi('trai',{ao:'#8d4aa3',quan:'#4a6fa0',tay:tuoi('#f3b52e','#8d4aa3')}))},
 tao:{sau:()=>di(606,.76,-150,1240,60,-13,nguoi('ba',{vay:'#2f86b0',khan:'#f3b52e'}))+di(610,.74,1240,-200,54,-19,nguoi('trai',{ao:'#e2473a',quan:'#3f6fa0'})),giua:()=>di(742,.98,-260,1300,56,-9,nguoi('ong',{quan:'#4a6fb0',ao:'#fff0c8',mu:'#e2b23a'})+`<g transform="translate(112 0)">${V.xecut('#e2563f',N(9,i=>at(-38+(i%5)*20,-66-((i/5)|0)*16,.86,V.qua(i%3?'#dc352c':'#f2a02c'))))}</g>`),dung:()=>at(420,824,.92,nguoi('gai',{tay:tuoi('#f3bf2e','#ef4f86')}))},
 cam:{sau:()=>di(606,.76,-150,1240,56,-13,nguoi('trai',{ao:'#1f9d95',quan:'#f0862e',toc:'#2f2320',ung:'#e2563f'}))+di(610,.74,1240,-200,62,-19,nguoi('ong',{quan:'#c8562f',ao:'#fff0c8',mu:'#7fae4a'})),giua:()=>di(742,.98,-260,1300,58,-9,nguoi('ba',{vay:'#e5688f',khan:'#1f9d95',tay:`<path d="M-2-118Q8-92 32-90" stroke="#e5688f" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="36" cy="-90" r="7.500" fill="#f7c8a0"/>`})+`<g transform="translate(126 0)">${V.xecut('#1f9d95',N(9,i=>at(-38+(i%5)*20,-66-((i/5)|0)*16,.86,V.qua(i%3?'#f7902a':'#f7d23a'))))}</g>`),dung:()=>at(420,824,.92,nguoi('gai',{vay:'#f7b52c',mu:'#ef6a4a',toc:'#4a2c22',ung:'#1f9d95',tay:tuoi('#e2563f','#f7b52c')}))}};
function tuoi(b,a){return `<path d="M0-92Q12-76 34-74" stroke="${a}" stroke-width="13" stroke-linecap="round" fill="none"/><g transform="translate(48 -42) rotate(16)">${V.O.binh(b).replace(/^<ellipse[^>]*>/,'')}</g><circle cx="42" cy="-90" r="7" fill="#f7c8a0"/><g fill="#7cc8e8">${N(9,i=>`<ellipse class="gn" style="--d:${-i*.11}s" cx="${98+(i%3)*8}" cy="${-62+(i%2)*4}" rx="2.400" ry="5"/>`)}</g>`}
const sv0=(s,c)=>sv('0 0 1600 900',s,c);
const anh=(id,l)=>`<img class="nen ${l}" src="${GOC}img/${id}-${l}.webp" alt="" draggable="false">`;
const CSAC={rau:['#e2362c','#f7b52c','#35ada2','#ef5f94'],thu:['#f0862e','#f8c62e','#3a9bb3','#c8364a'],tao:['#e4473a','#5fb0c8','#f6c445','#7dbb4a'],cam:['#1f9d95','#f7902a','#ef5f94','#f7d23a']};
const CO={rau:P=>[VP.thucq(200,'#dc4684',2),VP.duong(170,'#f9bf27',1)],thu:P=>[VP.duong(180,'#f0862e',2),VP.thucq(190,'#c23a5c',3)],tao:P=>[VP.duong(170,'#f9bf27',1),VP.thucq(190,'#ef5f94',2)],cam:P=>[VP.thucq(190,'#f0862e',2),VP.duong(170,'#f9bf27',4)]};
let dem_=0;/* ---------- đèn đường: ban ngày tắt, tối thắp vàng ---------- */
const DEN=[[292,768,.9],[596,694,1.12],[944,694,1.06],[1290,694,1.06]];
const cot=`<ellipse cy="3" rx="26" ry="5" fill="#2a1420" opacity=".28"/><path d="M-13 2L-8-16H8L13 2Z" fill="#2f3f45"/><rect x="-4" y="-190" width="8" height="178" fill="${V.H('#3d5159')}"/><rect x="-8" y="-120" width="16" height="7" rx="3" fill="#2f3f45"/><path d="M-22-178H22" stroke="#2f3f45" stroke-width="5" stroke-linecap="round"/><path d="M-13-190H13L19-232H-19Z" fill="#fdf0c4" stroke="#2f3f45" stroke-width="4"/><path d="M0-190V-232" stroke="#2f3f45" stroke-width="2.500"/><path d="M-25-232L0-256L25-232Z" fill="#2f3f45"/><circle cy="-259" r="5" fill="#2f3f45"/>`;
const denSang=`<circle cy="-210" r="95" fill="url(#vngl)"/><path d="M-11-192H11L17-230H-17Z" fill="#fff2b0"/><circle cy="-210" r="26" fill="#ffe9a0" opacity=".55"/>`;
/* lớp tối: nhân màu xanh đêm, chừa quầng vàng quanh đèn (giữ nguyên màu trái cây trong quầng) */
const toi=(id,l,w,s)=>sv(`0 0 ${w} 900`,`<rect width="${w}" height="900" fill="#2b3568"/>${s}`,l==='hold'?'toi day-t':'toi',l==='hold'?'xMidYMax meet':undefined).replace('<svg ',`<svg style="--m:url(${GOC}img/${id}-${l}.webp)" `);
const quang=(x,y,r,k=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*k|0}" fill="url(#vnqg)"/>`;
function scene(id){const U=++dem_,P=PAL[id],r=rng(4),cs=CSAC[id],G=NGUOI[id],w=P.k==='rau'?168:528;const L1=strung(P.k==='rau'?500:-20,w+4,870,w+12,P.k==='rau'?4:8,24,P.k==='rau'?.9:.7),tl=CO[id](P);
 return sv('0 0 1600 900',DEF('d'+id+U,P.sky)+`<rect width="1600" height="900" fill="url(#skd${id}${U})"/><circle cx="700" cy="150" r="120" fill="#fffbe0" opacity=".5"/><circle cx="700" cy="150" r="70" fill="#fff3b0"/><g class="cl">${cloud(480,96,.9)}${cloud(860,120,1)}</g><g class="cl b">${P.k==='rau'?'':cloud(480,290,.8,.8)+cloud(80,380,.7,.7)}${cloud(1330,190,1.300,.85)}</g><g class="brd">${at(420,190,1,bird)}${at(470,168,.8,bird)}</g>`,'s-day')
 +sv('0 0 1600 900',DEF('n'+id+U,P.nsky)+`<rect width="1600" height="900" fill="url(#skn${id}${U})"/>${N(90,()=>`<circle cx="${(r()*1600)|0}" cy="${(r()*460)|0}" r="${(.8+r()*1.800).toFixed(1)}" fill="#fff" opacity="${(.35+r()*.6).toFixed(2)}"/>`)}<circle cx="700" cy="130" r="100" fill="#fff6d0" opacity=".12"/><circle cx="700" cy="130" r="48" fill="#fff3cf"/><circle cx="684" cy="118" r="8" fill="#eedfb2"/><circle cx="714" cy="144" r="11" fill="#eedfb2"/><g class="dtet">${fire(800,120,['#ffd257','#ff8a6b'],70)}${fire(610,140,['#ffb3c7','#fff0b8'],52)}${fire(500,100,['#a8e6c4','#ffe08a'],44)}</g>`,'s-night')
 +anh(id,'bg')+sv0(`<g class="dtet">${L1.s}${P.k==='rau'?at(626,566,1,`${V.O.chau('#c8463f',30,34)}<path d="M0-34C-4-70 20-80 26-120M-2-60C-20-76-22-96-34-108M8-78L-8-118" stroke="#6b4529" stroke-width="6" fill="none" stroke-linecap="round"/>${maiOn(5,44,-2,-104,50,42,8)}`):at(610,612,1,`${V.O.chau('#c8463f',30,34)}<path d="M0-34C-4-70 20-80 26-120M-2-60C-20-76-22-96-34-108M8-78L-8-118" stroke="#6b4529" stroke-width="6" fill="none" stroke-linecap="round"/>${maiOn(5,44,-2,-104,50,42,8)}`)}</g>`+G.sau(),'land')
 +anh(id,'mid')+sv0(lay(258,668,.92,tl[0],1)+lay(622,668,.8,tl[1],2)+at(640,690,.95,chongchong(cs))+at(286,690,.8,chongchong([cs[2],cs[1]]))+DEN.map(([x,y,k])=>at(x,y,k,cot)).join('')+G.giua()+`<g class="dem">${at(446,750,.98,V.xecut(cs[2],N(8,i=>at(-34+(i%4)*24,-66-((i/4)|0)*18,.86,V.qua(id==='cam'?'#f7902a':id==='tao'?'#dc352c':['#e23b2e','#f0812a','#8cc152'][i%3])))))}</g>`,'land')
 +anh(id,'fg')+sv0(`<g class="ngay"><g class="nhay" style="--d:0s">${at(210,772,.95,DG.chim(id==='thu'?'#3a8fb0':'#e2432f'))}</g><g class="nhay" style="--d:-3s">${at(560,774,.85,DG.chim('#4fa3d8','#ffe08a'),-1)}</g></g>`+di(758,.74,-120,1150,95,-13,id==='tao'||id==='cam'?thu('Meow!',DG.meo('#f0b070','#c4703a')):thu('Squeak! Hello!',DG.nhim))+`<g class="ngay">${G.dung()}</g>`+at(376,884,.9,P.k==='trai'?'<g class="ngay">'+thu('Cluck, cluck!',DG.ga(id==='cam'?'#e8a05a':'#fff6e6'))+'</g>':id==='tao'||id==='cam'?thu('Cluck, cluck!',DG.ga(id==='cam'?'#e8a05a':'#fff6e6')):thu('Meow!',DG.meo()))
  +N(6,i=>lay([14,290,498,660,1010,1330][i],900,[1.2,1,1.1,1,1.2,1.2][i],i%2?VP.anh(74,cs[i%4]):VP.tulip(70,cs[(i+1)%4]),i,1.6))
  +`<g class="ngay"><g transform="translate(150 700)">${butter('#4fa3d8',0)}</g><g transform="translate(540 660)">${butter('#f7b52c',-4)}</g><g transform="translate(330 560) scale(.8)">${butter('#ef5f94',-7)}</g></g>`+`<g class="dtet">${at(500,770,1,neu(200))}</g>`,'land')
 +sv0(gio+roi(id,P),'life')
 +toi(id,'bg',1600,DEN.map(([x,y,k])=>quang(x,y-150*k,330,.95)+quang(x,y-20,250,.75)).join('')+quang(420,850,230,.7))
 +sv('0 0 1600 900',DEN.map(([x,y,k])=>at(x,y,k,denSang)).join('')+N(18,i=>`<circle class="ff" style="--d:${-i*.7}s" cx="${(60+r()*900)|0}" cy="${(560+r()*300)|0}" r="3.600" fill="#fff2a0"/>`)+`<g class="dtet">${L1.g}</g>`,'glow')}
/* ---------- khung ảnh bên phải (820×900) ---------- */
function hold(id){const P=PAL[id],rau=P.k==='rau',cs=CSAC[id],y=rau?270:262;const Ls=rau?[[44,y,1.200],[640,y,1.1],[780,y,1.200]]:[[68,y,1.200],[756,y,1.200]];
 return `<img class="nen day" src="${GOC}img/${id}-hold.webp" alt="" draggable="false">`+sv('0 0 820 900','<g class="hl">'+lay(806,894,1.1,CO[id](P)[1],3)+'</g>'+N(5,i=>lay(210+i*96,906,1.1,i%2?VP.tulip(60,cs[i%4]):VP.anh(66,cs[i%4]),i,1.5))+[rau?36:70,rau?790:754].map(x=>`<g class="nt"><path d="M${x} 262V276" stroke="#2f3f45" stroke-width="4"/><path d="M${x-15} 282L${x} 270L${x+15} 282Z" fill="#2f3f45"/><path d="M${x-12} 282H${x+12}L${x+8} 316H${x-8}Z" fill="#ffe9a8" stroke="#2f3f45" stroke-width="3"/></g>`).join('')+`<g class="dtet">${rau?maiOn(3,40,410,56,310,26,12):maiOn(3,44,410,50,320,24,12)}${Ls.map(a=>lant(...a)).join('')}${T('lixi',rau?600:250,250,38,52)}${T('lixi',rau?130:540,250,38,52)}${T('de',330,752,118,148)}${T('dua',222,822,84,78)}</g>`,'land','xMidYMax meet')
 +toi(id,'hold',820,quang(410,300,470,.8)+quang(410,860,420,.42)+(rau?quang(702,530,170):''))
 +sv('0 0 820 900',(rau?`<rect x="676" y="500" width="52" height="60" fill="#ffd57c"/><circle cx="702" cy="530" r="90" fill="url(#vngl)"/>`:'')+[rau?[36,300]:[70,300],rau?[790,300]:[754,300]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="80" fill="url(#vngl)"/>`).join('')+`<g class="dtet">${Ls.map(a=>lantGlow(...a)).join('')}</g>`,'glow','xMidYMax meet')}
/* ---------- 10 chậu của 10 mục: mỗi mục một loại cây ---------- */
const AC=['#f3b52e','#ef5f94','#f0812a','#58b0c4','#d9484a','#3aa79c','#8d62c4','#7db548','#e8744f','#c8463f'];
function spot(id,i){let s;const c=AC[i];
 if(i===9)s=`<g transform="scale(.66)">${[[-46,'#ef7d6c',96],[0,'#f3bf48',122],[46,'#5fb9a8',104]].map(([x,c,h])=>`<path d="M${x-22} 0V${-h}L${x} ${-h-26}L${x+22} ${-h}V0Z" fill="${V.W(c)}"/>${N(4,k=>`<rect x="${x-14+(k%2)*17}" y="${-h+10+(k>>1)*28}" width="11" height="17" rx="5" fill="#fff6d8"/>`)}<path d="M${x-7} 0v-20a7 7 0 0 1 14 0V0z" fill="#7a4a34"/>`).join('')}<g transform="translate(82 0)"><path d="M0 0V-74" stroke="#4a5a62" stroke-width="5"/><path d="M-9-74H9L6-94H-6Z" fill="#ffe7a0"/></g></g>`;
 else{const cay=[()=>`<path d="M0 0C-2-16 2-26 0-40" stroke="#6aa843" stroke-width="6" fill="none"/>${V.ro(-58,V.la(40,17,'#8cc152'),0,-34)}${V.ro(56,V.la(44,18,'#a5cf5e'),0,-38)}`,()=>at(0,0,1.15,VP.dau(1)),()=>[-24,0,24].map((x,k)=>at(x,2-k%2*3,.86,VP.carot(k+1))).join(''),()=>at(0,4,.84,VP.bap(1)),()=>at(0,0,.86,VP.ot(1)),()=>at(0,0,.66,VP.ca(1)),()=>at(0,0,.88,VP.tim(1)),()=>V.cay(56,46,34,{seed:5,n:70,sl:10,kq:.62,qua:id==='cam'?'#f7902a':'#dc352c'}),()=>[-28,0,28].map((x,k)=>at(x,0,.56-Math.abs(k-1)*.06,VP.duong(150-Math.abs(k-1)*40,k===1?'#f9bf27':'#f0862e',k+1))).join('')][i]().replace(/<ellipse cy="2"[^>]*fill="#2a1420"[^>]*>/g,'');
  s=(i%3===2?V.O.go(76,32,c):V.O.chau(c,34,32))+`<g transform="translate(0 -34) scale(.92)">${cay}</g>`}
 return sv('-75 -150 150 160',s+`<g class="dtet">${i%2?lant(-46,-60,.62):lant(48,-66,.62)}${maiOn(20+i,5,0,-46,44,34,5)}</g>`,'spot','xMidYMax meet')}
/* hoa tiến độ: nụ → nở */
const FLC=['#ee8f6f','#f7c65b','#e2768e','#b08fd0','#fff'];
const bloom=i=>{const c=FLC[i%5];return sv('-32 -76 64 80',`<path d="M0 2Q-4-22 0-46" stroke="#4f8a45" stroke-width="4" fill="none"/><path d="M0-14C-8-28-24-26-26-20C-20-10-8-8 0-14ZM0-20C8-34 22-32 25-26C20-16 8-14 0-20Z" fill="#6faa55"/><g class="nu"><path d="M-7-46C-8-58 0-64 0-64S8-58 7-46C6-40-6-40-7-46Z" fill="${c==='#fff'?'#f3efdc':c}"/><path d="M-8-44C-6-52-3-54 0-50C3-54 6-52 8-44C6-38-6-38-8-44Z" fill="#6faa55"/></g><g class="no">${N(8,k=>`<ellipse cy="-13" rx="7" ry="12" transform="translate(0 -50) rotate(${k*45})" fill="${c}"/>`)}<circle cy="-50" r="8" fill="${c==='#f7c65b'?'#d98a3a':'#f9d35f'}"/></g>`,'fl')};
/* bồ công anh đếm giờ: n hạt */
const dande=n=>sv('-130 -150 260 330',`<path d="M0 180C-14 110 8 60 0 0" stroke="#79aa5a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-2 180C-50 170-84 130-90 104C-50 112-14 140-2 180Z" fill="#86ba5f"/><path d="M0 176C36 160 70 130 74 100C36 112 8 140 0 176Z" fill="#9ccb77"/>${N(n,i=>{const a=i*2.39996,q=34+Math.sqrt((i+.5)/n)*80,x=Math.cos(a)*q,y=Math.sin(a)*q-10;return `<g class="hat" data-i="${i}" style="--x:${(140+i%5*30)}px;--y:${-60-(i%7)*24}px"><path d="M0-10L${x|0} ${y|0}" stroke="#d8dcc4" stroke-width="1.600"/><g transform="translate(${x|0} ${y|0})">${N(8,k=>`<path d="M0 0L${(Math.cos(k*.785)*13)|0} ${(Math.sin(k*.785)*13)|0}" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>`)}<circle r="2.600" fill="#c9b98a"/></g></g>`})}<circle cy="-10" r="15" fill="#b59a62"/><circle cx="-4" cy="-14" r="8" fill="#cdb47e"/>`,'dd','xMidYMid meet');
const ground=id=>{const P=PAL[id],cs=CSAC[id];return sv('0 0 1600 120',`<path d="M0 50Q200 26 420 46T860 40T1260 48T1600 36V120H0Z" fill="${P.h[2]}"/><path d="M0 74Q260 54 560 72T1100 66T1600 70V120H0Z" fill="${P.h[3]}"/>${N(40,i=>at(12+i*40.5,118-(i*7)%9,.62,[()=>VP.tulip(46,cs[i%4]),()=>VP.co(28,V.GR[i%4]),()=>VP.cuc(36,cs[(i+1)%4]),()=>VP.anh(48,cs[(i+2)%4]),()=>VP.co(26,V.GR[(i+2)%4])][i%5]()))}`,'land','none')};
/* biến màu cho giao diện, sinh từ bảng màu */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tr=(a,b,k)=>'#'+rgb(a).map((v,i)=>Math.round(v*(1-k)+rgb(b)[i]*k).toString(16).padStart(2,'0')).join('');
/* màu buổi tối: giấy, thẻ, nền nhạt, viền, chữ phụ */
const dem=P=>P.nsky[0]==='#152544'?['#1d3237','#294147','#37535a','#456269','#bdd0c8']:['#2a2846','#383557','#49466d','#5a5681','#cdc7e0'];
const css=()=>Object.entries(GD).map(([id,P])=>{const u=P.ui,n=dem(P);
 return `[data-s=${id}]{--paper:${u[0]};--card:#fffefb;--ink:${u[1]};--mut:${u[2]};--acc:${u[3]};--hot:${P.a2};--soft:${u[4]};--line:${u[5]};--g:${P.h[3]};--a2:${P.a2};--sk:${P.sky[0]};--cp:${u[3]};--cs:${u[4]}}[data-s=${id}] .fld{--gt:${P.h[4]};--gb:${tr(P.h[1],P.h[2],.3)};--gi:#17301a}
[data-n="1"][data-s=${id}]{--paper:${n[0]};--card:${n[1]};--soft:${n[2]};--line:${n[3]};--mut:${n[4]};--ink:#f6f3e2;--acc:#ffd98a;--acT:#33301b;--hot:#ffc9a4;--g:${tr(P.h[4],'#26364a',.55)}}[data-n="1"][data-s=${id}] .fld{--gt:${tr(P.h[4],'#25324d',.62)};--gb:${tr(P.h[4],'#2b3352',.76)};--gi:#f6f3e2}`}).join('\n');
const con=id=>{const k=PAL[id].con;return k==='meo'?sv('-44 -90 92 98',DG.meo(),'shp'):k==='nhim'?sv('-46 -52 92 62',DG.nhim,'shp'):k==='ga'?sv('-46 -80 92 88',DG.ga(),'shp'):sv('-42 -52 84 60',DG.chim(),'shp')};
window.CH={goc:u=>{GOC=u},defs:()=>GR.replace(/<\/?defs>/g,'')+V.defs(),PAL,GD,css,dem,con,scene,hold,spot,bloom,dande,ground,cloud:()=>sv("-115 -60 230 90",cloud(0,0,1,1),"cld"),mai:()=>sv('-12 -12 24 24',mai(0,0,10),'',''),AC};
})();

/* Đúng: cánh hoa, lá rơi · Sai: nhánh cây khô rơi. VUON_ROI.dat(nơi vẽ, vườn đang chọn) rồi .hoa(n) / .canh() */
window.VUON_ROI=(()=>{let HO,VO;const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.random()*a.length|0];
const HOA_MAU={rau:[0,['#6aa843','#8cc152','#4f8a3a'],['#ef5f94','#f7b52c','#ffd0dd','#f08a5a','#b98ad6']],thu:[0,['#d9602c','#f0962e','#f8c645'],['#c8364a','#f7b52c','#f7cdb0','#e2768e','#fff1d6']],tao:[0,['#6ba56b','#8cc152','#4f8a55'],['#f7aec4','#ffe3ec','#ef8fae','#ffc9d8','#fff']],cam:[0,['#6f9a3a','#8cc152','#b0c652'],['#fff','#ffd9b0','#f7902a','#f7c62e','#ffe9cf']]};
const LA=(c,d)=>`<path d="M0-15C11-9 11 7 0 15C-11 7-11-9 0-15Z" fill="${c}"/><path d="M0-12V18M0-3L5-7M0 4L-5 0" stroke="${d}" stroke-width="1.500" fill="none" stroke-linecap="round" opacity=".55"/>`;
const PHONG=c=>`<path d="M0-16L4-8L11-11L9-3L17-1L10 5L11 11L3 9L0 14L-3 9L-11 11L-10 5L-17-1L-9-3L-11-11L-4-8Z" fill="${c}"/><path d="M0-9V20" stroke="#7a3a1c" stroke-width="1.600" opacity=".5"/>`;
const CANH=c=>`<path d="M0-12C9-13 12-2 6 6C3 10-3 10-6 6C-12-2-9-13 0-12Z" fill="${c}"/><path d="M0 8C-1 2 0-4 0-8" stroke="#000" stroke-width="1.200" opacity=".13" fill="none"/>`;
const HOA=c=>[0,72,144,216,288].map(a=>`<ellipse cy="-9" rx="6.500" ry="8.500" transform="rotate(${a})" fill="${c}"/>`).join('')+'<circle r="5" fill="#f3b32c"/>';
/* nhánh khô: thân cong thon dần, nhánh con, vài lá héo */
function KHO(){const L=R(80,170),k=R(-16,16),c=P(['#7a5233','#8a5f3a','#6a452b']),s=P(['#a87a4e','#b98c5c']);let o='';
 const pt=t=>[L*(t-.5),k*Math.sin(t*Math.PI)+Math.sin(t*9)*3];
 let up='',dn='';for(let i=0;i<=8;i++){const t=i/8,[x,y]=pt(t),w=(1-t*.8)*L*.05;up+=(i?'L':'M')+x.toFixed(1)+' '+(y-w).toFixed(1);dn='L'+x.toFixed(1)+' '+(y+w).toFixed(1)+dn}
 [.28,.46,.62,.78].forEach((t,i)=>{const[x,y]=pt(t),z=i%2?1:-1,l=L*R(.16,.3)*(1.15-t*.4),x2=x+l*.75,y2=y+z*l*.8,w=(1-t*.8)*L*.045;
  o+=`<path d="M${x} ${y}Q${x+l*.25} ${y+z*l*.5} ${x2} ${y2}" stroke="${c}" stroke-width="${w*1.3}" fill="none" stroke-linecap="round"/><path d="M${x+l*.3} ${y+z*l*.45}l${l*.1} ${z*l*.32}" stroke="${c}" stroke-width="${w*.7}" stroke-linecap="round"/>`;
  if(Math.random()<.45)o+=`<g transform="translate(${x2} ${y2}) rotate(${z>0?-40:-140}) scale(.7)"><path d="M0 0C9 3 9 15 1 21C-7 15-8 5 0 0Z" fill="${P(['#b5793a','#c9934c','#9c5f33'])}"/><path d="M0 2L1 17" stroke="#6a452b" opacity=".6"/></g>`});
 return o+`<path d="${up}${dn}Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M${-L*.42} ${pt(.08)[1]-L*.018}L${-L*.12} ${pt(.38)[1]-L*.014}" stroke="${s}" stroke-width="2.200" stroke-linecap="round" opacity=".8"/><ellipse cx="${-L/2}" cy="0" rx="${L*.022}" ry="${L*.052}" fill="#d9b483"/>`}
let D=[],raf=0,tr=0;
function them(h,o){const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('width',1);e.setAttribute('height',1);e.innerHTML=`<g class="ne"><g transform="scale(${o.k})">${h}</g></g>`;e.style.transform='translate(-300px,-300px)';HO().append(e);D.push({e,t:-o.tre,...o});if(!raf){tr=performance.now();raf=requestAnimationFrame(ve)}}
function ve(n){const d=Math.min(.05,(n-tr)/1000);tr=n;const H=innerHeight;D=D.filter(o=>{o.t+=d;if(o.t<0)return 1;let x,y,a,op=1;
 if(o.canh){ // nhánh khô: rơi nhanh dần, chạm đáy nảy nhẹ rồi nằm yên, mờ đi
  if(!o.nam){o.vy+=1500*d;o.y+=o.vy*d;o.a+=o.va*d;o.x+=o.vx*d;if(o.y>H-o.day&&o.vy>0){o.y=H-o.day;o.vy*=-.3;o.va*=-.35;o.vx*=.4;if(++o.nay>2){o.nam=o.t}}}
  else op=1-Math.max(0,o.t-o.nam-.9)/.6;x=o.x;y=o.y;a=o.a}
 else{y=-40+o.v*o.t;x=o.x+Math.sin(o.t*o.f+o.p)*o.w+o.g*o.t;a=Math.sin(o.t*o.f+o.p+.8)*55+o.r*o.t;op=Math.min(1,(H+30-y)/140)}
 if(op<=0||y>H+60){o.e.remove();return 0}
 o.e.style.opacity=op;o.e.style.transform=`translate(${x}px,${y}px) rotate(${a}deg)`+(o.canh?'':` scaleX(${(.55+.45*Math.cos(o.t*o.f*.9+o.p)).toFixed(3)})`);return 1});
 raf=D.length?requestAnimationFrame(ve):0}
/* một chiếc lá, cánh hoa hoặc bông hoa bất kỳ theo màu vườn đang chọn */
function motHoa(){const[,l,h]=HOA_MAU[VO()],z=Math.random(),c=P(h);return z<.38?(VO()==='thu'&&Math.random()<.5?PHONG(P(l)):LA(P(l),'#2c4a1c')):z<.88?CANH(c):HOA(c)}
function hoaRoi(n){const W=innerWidth;n=Math.min(n,70-D.length);for(let i=0;i<n;i++){const m=motHoa();
 them(m,{k:R(.95,1.8),tre:R(0,1.1),x:(i+Math.random())/n*W,v:R(210,360),f:R(1.6,3),p:R(0,6.3),w:R(24,60),g:R(-26,26),r:R(-50,50)})}}
function canhRoi(){D=D.filter(o=>!o.canh||(o.e.remove(),0));const W=innerWidth,n=W<600?5:8;for(let i=0;i<n;i++)them(KHO(),{canh:1,k:W<600?.75:1.1,tre:i*.06+R(0,.12),x:(i+R(.2,.8))/n*W,y:-90,vx:R(-40,40),vy:R(60,220),a:R(-70,70),va:R(-130,130),day:R(14,46),nay:0});
 for(let i=0;i<6;i++)them(LA('#b5793a','#6a452b'),{k:R(.6,1),tre:R(.1,.7),x:R(0,W),v:R(240,340),f:2,p:R(0,6),w:36,g:0,r:40})}
return{dat(h,v){HO=h;VO=v},hoa:hoaRoi,canh:canhRoi,mot:motHoa,manh:(l,c)=>l===2?LA(P(HOA_MAU[VO()][1]),'#2c4a1c'):l?CANH(c):HOA(c)}})();

/* Hoa lá đang rơi biết né chuột, ngón tay; bấm trúng thì bung ra nhiều hoa nhỏ, cánh nhỏ (chị dặn 1/1/2027).
   Mọi thứ rơi có lớp .ne đều được tính: .pu-la (trong bài), cảnh vườn và mưa hoa (Shadow DOM, báo bằng VUON_CHAM.goc). Hoa mai Tết vẽ canvas thì qua TET.chamMai.
   Chỉ nghe vị trí chuột, lớp hoa vẫn pointer-events:none nên không chặn cú bấm vào đáp án. */
window.VUON_CHAM=(()=>{const R=(a,b)=>a+Math.random()*(b-a),RO=window.VUON_ROI,GOC=new Set(),S=new WeakMap();
let mx=-9e3,my=-9e3,luc=0,raf=0,tr=0,M=[],L=null;
const tatca=()=>{const a=[...document.querySelectorAll('.pu-la .ne')];GOC.forEach(f=>{const r=f();if(r)a.push(...r.querySelectorAll('.ne'))});return a};
const tam=e=>{const b=e.getBoundingClientRect();return b.width&&b.bottom>-20&&b.top<innerHeight+20?[b.left+b.width/2,b.top+b.height/2,Math.max(b.width,b.height)/2]:null};
/* 1 đơn vị của lớp .ne dài bao nhiêu điểm ảnh (cảnh vườn là SVG co giãn) */
const tile=e=>{const v=e.ownerSVGElement,m=v&&v.getScreenCTM();return m?Math.hypot(m.a,m.b)||1:1};
function buoc(n){const dt=Math.min(.3,(n-tr)/1000),d=Math.min(.04,dt);tr=n;let con=performance.now()-luc<300;
 const A=tatca().map(e=>[e,S.get(e)]).filter(([,s])=>con||(s&&s.song)).map(([e,s])=>[e,s,s&&s.an?null:tam(e)]),W=[];
 for(let[e,s,c]of A){if(!s)S.set(e,s={x:0,y:0,a:0,vx:0,vy:0,va:0,k:tile(e)});if(s.an)continue;
  if(c&&con){const dx=c[0]-mx,dy=c[1]-my,r=Math.hypot(dx,dy)||1,tam2=85+c[2];if(r<tam2){const f=(1-r/tam2)*5200;s.vx+=dx/r*f*d;s.vy+=dy/r*f*d*.7;s.va+=(dx>0?1:-1)*f*d*.9}}
  s.vx+=(-s.x*7-s.vx*3.4)*d;s.vy+=(-s.y*7-s.vy*3.4)*d;s.va+=(-s.a*5-s.va*2.6)*d;s.x+=s.vx*d;s.y+=s.vy*d;s.a+=s.va*d;
  s.song=Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.a)+Math.abs(s.vx)+Math.abs(s.vy)>1.5;if(!s.song&&!con)s.x=s.y=s.a=s.vx=s.vy=s.va=0;W.push([e,s])}
 for(const[e,s]of W)e.style.transform=s.song||s.x?`translate(${(s.x/s.k).toFixed(1)}px,${(s.y/s.k).toFixed(1)}px) rotate(${s.a.toFixed(1)}deg)`:'';
 M=M.filter(o=>{o.t+=dt;if(o.t>o.h){o.e.remove();return 0}o.vx*=1-2.2*d;o.vy+=(150-o.vy*1.5)*d;o.x+=(o.vx+Math.sin(o.t*4+o.p)*26)*d;o.y+=o.vy*d;o.a+=o.va*d;
  o.e.style.transform=`translate(${o.x}px,${o.y}px) rotate(${o.a}deg) scale(${Math.min(1,o.t*7+.3)})`;o.e.style.opacity=Math.min(1,(o.h-o.t)/.7);return 1});
 if(con||M.length||W.some(w=>w[1].song))raf=requestAnimationFrame(buoc);else raf=0}
const chay=()=>{if(!raf){tr=performance.now();raf=requestAnimationFrame(buoc)}};
/* bung ra ở (x,y): hoa nhỏ + cánh nhỏ cùng màu, thêm vài chiếc lá non */
function no(x,y,mau,to=18){if(!L||!L.isConnected){L=document.createElement('div');L.className='pu vn-bung';L.setAttribute('aria-hidden','true');L.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147480400';document.body.append(L)}
 const n=Math.min(10,70-M.length);for(let i=0;i<n;i++){const e=document.createElement('div'),z=R(.75,1.15)*Math.max(14,Math.min(26,to)),g=i/n*6.283+R(-.3,.3),v=R(120,230);e.style.cssText=`position:absolute;left:${-z/2}px;top:${-z/2}px;width:${z}px;height:${z}px;will-change:transform`;
  e.innerHTML=`<svg viewBox="-20 -20 40 40" width="${z}" height="${z}" style="display:block;overflow:visible">${RO.manh(i%5===4?2:i%2,mau)}</svg>`;L.append(e);M.push({e,t:0,h:R(1.5,2.4),x,y,vx:Math.cos(g)*v,vy:Math.sin(g)*v-70,a:R(0,360),va:R(-200,200),p:R(0,6)})}chay()}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;luc=performance.now();chay()},{passive:true,capture:true});
addEventListener('click',e=>{if(!e.isTrusted||!e.clientX&&!e.clientY)return;const P=e.composedPath().filter(x=>x.closest);if(P[0]&&P[0].closest('.pu-ink,.pu-board,.pu-bbar'))return;
 /* bấm vào nút, đáp án thì chỉ bung khi trúng hẳn bông hoa; bấm chỗ trống thì lấy bông gần nhất, vì hoa đang né chuột */
 const x=e.clientX,y=e.clientY,nut=P.some(t=>t.matches('a,button,input,select,textarea,label,summary,[role=button],[onclick],.nguoi,.thu')||(t.nodeType===1&&t.ownerDocument===document&&getComputedStyle(t).cursor==='pointer'&&t!==document.body&&t!==document.documentElement)),xa=nut?6:70;
 let g=null,gan=1e9;for(const el of tatca()){const s=S.get(el);if(s&&s.an)continue;const c=tam(el);if(!c)continue;const r=Math.hypot(c[0]-x,c[1]-y)-c[2];if(r<xa&&r<gan){gan=r;g=[el,c]}}
 if(!g){const m=window.TET&&TET.chamMai&&TET.chamMai(x,y,nut?16:80);if(m){no(m[0],m[1],'#ffcb16',16);nut||keu()}return}
 const[el,c]=g,f=el.querySelector('[fill]:not([fill=none])');no(c[0],c[1],f&&f.getAttribute('fill')||'#f08a5a',c[2]*1.1);nut||keu();
 /* bông vừa bung thì ẩn, tới vòng rơi sau mới hiện lại từ trên trời */
 const s=S.get(el)||{x:0,y:0,a:0,vx:0,vy:0,va:0,k:tile(el)};S.set(el,s);s.an=1;el.style.opacity=0;const cha=el.parentNode,hien=v=>{if(v.target!==cha)return;cha.removeEventListener('animationiteration',hien);s.an=0;s.x=s.y=s.a=s.vx=s.vy=s.va=0;el.style.transform=el.style.opacity=''};cha.addEventListener('animationiteration',hien)},true);
const keu=()=>{try{window.VUON&&VUON.keuBung&&VUON.keuBung()}catch(e){}};
return{goc:f=>GOC.add(f),no}})();

/* Hai bạn nhỏ trêu khi sai: 10 trò. VUON_NHOC.dien(host, trò, 'b'|'g', lời, tiếng, giây) → trả hàm cất */
window.VUON_NHOC=(()=>{
const DA='#f9cfa6',DD='#dc9a68',N=(a,f)=>a.map(f).join('');
const TEN={le:'Lè lưỡi',cuoi:'Cười chỉ tay',mat:'Kéo mí mắt',heo:'Mũi heo',kinh:'Kính râm lắc tay',nhay:'Nhảy múa',treo:'Treo ngược',ngo:'Ló ra hù',ca:'Ném cà chua',ngong:'Cưỡi ngỗng'};
/* bàn tay: mo = xoè, chi = chỉ ngón, nam = nắm */
const TAY={mo:N([-62,-34,-6,22],(a,i)=>`<rect x="-7" y="-42" width="14" height="${36+(i%3?4:0)}" rx="7" transform="rotate(${a})" fill="${DA}" stroke="${DD}" stroke-width="2"/>`)+`<circle r="17" fill="${DA}"/><path d="M-12 12Q0 20 13 10" stroke="${DD}" stroke-width="2" fill="none"/>`,
 chi:`<path d="M-15 8L-33-9" stroke="${DD}" stroke-width="19" stroke-linecap="round"/><path d="M-15 8L-33-9" stroke="${DA}" stroke-width="15" stroke-linecap="round"/><rect x="-21" y="-60" width="17" height="66" rx="8.500" fill="${DA}" stroke="${DD}" stroke-width="2"/><path d="M-17-51q4.500-5 9 0" stroke="${DD}" stroke-width="2" fill="none"/><rect x="-20" y="-12" width="42" height="36" rx="15" fill="${DA}"/>${N([-3,8,18],(x,i)=>`<rect x="${x-6}" y="${-17+i*2}" width="13" height="27" rx="6.500" fill="${DA}" stroke="${DD}" stroke-width="2"/>`)}`,
 nam:`<circle r="18" fill="${DA}"/>${N([-9,1,11],x=>`<path d="M${x} -7q5 8 0 14" stroke="${DD}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`)}`};
const tay=(t,x,y,r,cls='',lat=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${lat} 1)"><g class="nt ${cls}">${TAY[t]}</g></g>`;
/* cánh tay: k = -1 trái / 1 phải, (ex,ey) điểm uốn khuỷu, (hx,hy) cổ tay */
const cap=(ao,k,ex,ey,hx,hy)=>{const x=150+k*52,y=268,q=(t,a,b,c)=>(1-t)**2*a+2*t*(1-t)*b+t*t*c;return `<path d="M${x} ${y}Q${ex} ${ey} ${hx} ${hy}" stroke="${DA}" stroke-width="25" stroke-linecap="round" fill="none"/><path d="M${x} ${y}Q${(x+ex)/2} ${(y+ey)/2} ${q(.42,x,ex,hx)} ${q(.42,y,ey,hy)}" stroke="${ao}" stroke-width="35" stroke-linecap="round" fill="none"/>`};
const LUOI=`<g class="nl"><path d="M130 184C130 178 170 178 170 184V218C170 246 130 246 130 218Z" fill="#f2697a"/><path d="M150 188V222" stroke="#cf4458" stroke-width="4" stroke-linecap="round"/><path d="M138 192V212" stroke="#ffb3bd" stroke-width="5" stroke-linecap="round"/></g>`;
const MIENG={le:`<path d="M112 166Q150 178 188 166C186 198 170 208 150 208S114 198 112 166Z" fill="#7d1f26"/><path d="M118 168Q150 178 182 168L180 176Q150 185 121 176Z" fill="#fff"/>${LUOI}`,
 cuoi:`<g class="nm"><path d="M106 160Q150 172 194 160C194 204 174 216 150 216S106 204 106 160Z" fill="#7d1f26"/><path d="M112 162Q150 173 188 162L185 173Q150 183 115 173Z" fill="#fff"/><path d="M122 200C132 184 168 184 178 200C168 214 132 214 122 200Z" fill="#f2697a"/></g>`,
 heo:`<path d="M126 186Q150 176 174 186Q170 200 150 200T126 186Z" fill="#7d1f26"/><g transform="translate(42 58) scale(.72)">${LUOI}</g>`,
 kinh:`<path d="M120 176Q152 200 186 168" stroke="#7d1f26" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M184 162q9 4 7 12" stroke="${DD}" stroke-width="4" stroke-linecap="round" fill="none"/>`};
const MO=(x,dx=3,dy=2,r=8.5)=>`<ellipse cx="${x}" cy="136" rx="13" ry="16" fill="#fff"/><circle cx="${x+dx}" cy="${136+dy}" r="${r}" fill="#3a2417"/><circle cx="${x+dx+3}" cy="${132+dy}" r="3" fill="#fff"/>`,NET=d=>`<path d="${d}" stroke="#3a2417" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const MAT={le:MO(122)+NET('M194 128L170 138L194 148'),
 cuoi:NET('M106 142Q120 122 134 142M168 142Q182 122 196 142')+`<g class="nn" fill="#8fd3f2" stroke="#5aaed6" stroke-width="2"><path d="M98 146C88 156 88 168 97 168S107 158 98 146Z"/><path d="M203 146C213 156 213 168 204 168S194 158 203 146Z"/></g>`,
 mat:MO(180,-2)+`<ellipse cx="120" cy="140" rx="15" ry="21" fill="#fff"/><path d="M106 146C108 168 132 168 134 146Q120 156 106 146Z" fill="#f08a8a"/><circle cx="121" cy="134" r="8.500" fill="#3a2417"/><circle cx="124" cy="130" r="3" fill="#fff"/>`,
 heo:MO(122,6)+MO(178,-6),
 kinh:`<g class="nk"><path d="M78 122H222" stroke="#2b2430" stroke-width="7"/><path d="M92 120H144V136C144 160 96 162 92 136ZM156 120H208V136C204 162 156 160 156 136Z" fill="#2b2430"/><path d="M102 128L122 128L108 146ZM166 128L186 128L172 146Z" fill="#fff" opacity=".35"/></g>`};
/* mỗi trò: mặt, miệng, tay sau đầu, tay trước đầu */
const tr=(ao)=>({
 le:['le','le',cap(ao,-1,22,250,62,150)+cap(ao,1,278,250,238,150),tay('mo',62,128,0,'v')+tay('mo',238,128,0,'v',-1)],
 cuoi:['cuoi','cuoi',cap(ao,1,262,300,268,238)+tay('chi',272,226,68,'ch'),cap(ao,-1,40,330,132,318)+tay('nam',134,316,80)],
 mat:['mat','le',cap(ao,1,276,250,238,150)+tay('mo',238,128,0,'v',-1),cap(ao,-1,14,272,96,216)+tay('chi',104,212,0,'',-1)],
 heo:['heo','heo',cap(ao,-1,22,250,62,150)+tay('mo',62,128,0,'v'),cap(ao,1,272,292,186,216)+tay('chi',186,212,-24)],
 kinh:['kinh','kinh',cap(ao,1,284,280,252,196)+tay('chi',254,184,0,'lc'),cap(ao,-1,30,290,96,326)+tay('nam',98,328,60)],
 nhay:['cuoi','le','',`<g class="nf">${cap(ao,-1,60,300,34,322)+tay('nam',30,326,40)+cap(ao,1,150,310,84,330)+tay('nam',80,332,40)}</g>`],
 gio:['cuoi','cuoi',cap(ao,-1,40,250,44,166)+cap(ao,1,260,250,256,166),tay('mo',42,146,-8,'v')+tay('mo',258,146,8,'v',-1)],
 hu:['heo','cuoi',cap(ao,-1,40,250,52,182)+cap(ao,1,260,250,248,182),tay('mo',50,160,-8,'v')+tay('mo',250,160,8,'v',-1)],
 nem:['le','cuoi',cap(ao,-1,30,290,96,326)+tay('nam',98,328,60),`<g class="nq">${cap(ao,1,288,262,256,176)}${tay('nam',256,160,0)}<g class="cc" transform="translate(258 128)">${CA}</g></g>`]});
const CA=`<circle r="22" fill="#e2432f"/><path d="M-12-8Q-8-15 0-16" stroke="#ff9d86" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M0-20L4-13L13-16L9-8L0-10L-9-8L-13-16L-4-13Z" fill="#4f9a3d"/>`;
const than=(w,p)=>{const g=w==='g',ao=g?'#ef5f94':'#f7bd2c',t=g?['#e8782f','#c75a1c']:['#5d3422','#43241a'],[m,mi,s,tr_]=tr(ao)[p];
 return `<g class="nb">${g?`<g fill="${t[0]}"><path d="M84 120C40 118 26 168 44 206C62 214 82 190 90 158Z"/><path d="M216 120C260 118 274 168 256 206C238 214 218 190 210 158Z"/></g><g fill="#ffd34d"><circle cx="82" cy="136" r="10"/><circle cx="218" cy="136" r="10"/></g>`:''}
 <path d="M92 350C88 280 104 244 150 244S212 280 208 350Z" fill="${ao}"/>${g?N([[118,292],[150,276],[182,294],[134,326],[168,322],[104,330],[198,330]],([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity=".9"/>`)+'<path d="M118 250Q150 276 182 250L176 243H124Z" fill="#fff"/>':`<path d="M112 350V300H188V350Z" fill="#1f9aa0"/><path d="M114 304L104 256M186 304L196 256" stroke="#1f9aa0" stroke-width="15"/><circle cx="115" cy="306" r="6" fill="#ffe08a"/><circle cx="185" cy="306" r="6" fill="#ffe08a"/><path d="M134 320H166V336Q150 346 134 336Z" fill="#17848a"/>`}
 ${s}<rect x="134" y="205" width="32" height="46" rx="14" fill="#efb98b"/>
 <g class="nd"><ellipse cx="80" cy="140" rx="14" ry="18" fill="#f3bd90"/><ellipse cx="220" cy="140" rx="14" ry="18" fill="#f3bd90"/>
 <path d="M150 52C200 52 224 88 222 136C220 188 190 222 150 222S80 188 78 136C76 88 100 52 150 52Z" fill="#fbd6ae"/>
 ${g?`<path d="M74 132C66 68 104 34 152 34S236 70 226 132C214 118 206 102 202 88C176 100 132 100 104 84C100 104 90 122 74 132Z" fill="${t[0]}"/><path d="M88 74C112 44 188 42 214 76" stroke="#fff2b8" stroke-width="13" fill="none" stroke-linecap="round"/><g transform="translate(200 62) rotate(24)" fill="#ef5f94"><path d="M0 0C-10-18-30-14-27 0S-10 16 0 0C10-18 30-14 27 0S10 16 0 0Z"/><circle r="7" fill="#d8407a"/></g>`
 :`<path d="M74 134C60 80 92 30 140 38C150 20 170 22 170 34C186 24 200 34 194 46C226 58 236 96 226 134C218 122 212 108 210 96C196 102 184 96 178 88C168 102 150 104 140 92C128 106 108 106 98 96C94 112 84 126 74 134Z" fill="${t[0]}"/><path d="M112 58Q130 46 150 52" stroke="#8a5636" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`}
 <g fill="#f59a86" opacity="${p==='heo'?.9:.6}"><ellipse cx="${p==='heo'?92:100}" cy="166" rx="${p==='heo'?20:15}" ry="${p==='heo'?17:10}"/><ellipse cx="${p==='heo'?208:200}" cy="166" rx="${p==='heo'?20:15}" ry="${p==='heo'?17:10}"/></g>
 ${m==='kinh'?`<path d="M106 108Q120 100 134 108M166 98Q184 88 198 102" stroke="${t[1]}" stroke-width="6" stroke-linecap="round" fill="none"/>`:`<path d="M106 112Q120 102 134 110M168 108Q184 100 196 112" stroke="${t[1]}" stroke-width="6" stroke-linecap="round" fill="none"/>`}
 ${MAT[m]}${g||m==='kinh'?'':'<g fill="#e09a6c"><circle cx="102" cy="154" r="2.500"/><circle cx="110" cy="158" r="2.500"/><circle cx="194" cy="158" r="2.500"/><circle cx="201" cy="154" r="2.500"/></g>'}
 ${p==='heo'?`<ellipse cx="150" cy="160" rx="21" ry="15" fill="#f4a58f" stroke="${DD}" stroke-width="3"/><ellipse cx="142" cy="160" rx="4" ry="6.500" fill="#a4553f"/><ellipse cx="158" cy="160" rx="4" ry="6.500" fill="#a4553f"/>`:`<path d="M144 150Q150 157 157 150" stroke="${DD}" stroke-width="4" stroke-linecap="round" fill="none"/>`}
 ${MIENG[mi]}</g>${tr_}</g>`};
const NGONG=k=>`<g class="gb"><g class="g1"><path d="M230 372L222 424M222 424L196 432M222 424L214 440" stroke="#ef8a24" stroke-width="11" stroke-linecap="round" fill="none"/></g><g class="g2"><path d="M276 372L284 424M284 424L258 432M284 424L276 440" stroke="#e07a18" stroke-width="11" stroke-linecap="round" fill="none"/></g>
 <path d="M390 268C408 250 420 262 412 284L372 330Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>${k}
 <path d="M124 128C108 180 176 214 150 282C134 352 204 390 272 388C352 386 396 340 392 286C360 312 306 306 268 290C214 270 206 206 184 156C176 116 132 104 124 128Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
 <path class="gc" d="M232 306C276 288 346 300 366 330C338 366 254 362 232 306Z" fill="#eaf0f2" stroke="#c3ced3" stroke-width="3"/><path d="M130 128L78 142Q70 150 82 156L130 154Z" fill="#f59a2c"/><path d="M84 152L128 156L92 168Q80 166 84 152Z" fill="#d9760f"/><circle cx="146" cy="132" r="7" fill="#2b2430"/><circle cx="144" cy="130" r="2.500" fill="#fff"/><path d="M134 116L158 122" stroke="#2b2430" stroke-width="5" stroke-linecap="round"/></g>`;
const svg=(w,p)=>p==='ngong'?`<svg viewBox="0 0 430 445" aria-hidden="true">${NGONG(`<g transform="translate(168 32) scale(.78)">${than(w,'gio')}</g>`)}</svg>`:`<svg viewBox="0 0 300 350" aria-hidden="true">${than(w,{treo:'le',ngo:'hu',ca:'nem'}[p]||p)}</svg>`;
const CSS=`.nh{position:fixed;z-index:10;pointer-events:none;border:0;padding:0;bottom:-14px;width:clamp(190px,25vw,330px);transform:translateY(130%)}
.nh.b{left:max(6px,5vw)}.nh.g{right:max(6px,5vw)}.nh svg{display:block;width:100%;height:auto;overflow:visible}
.nh.h{animation:nlen .55s cubic-bezier(.3,1.5,.5,1) both}.nh.x{animation:nxuong .35s ease-in both}
@keyframes nlen{from{transform:translateY(130%)}to{transform:none}}@keyframes nxuong{from{transform:none}to{transform:translateY(130%)}}
.nb,.nd,.nl,.nm,.nf,.nq,.nk,.nn{transform-box:view-box}.nb{transform-origin:150px 330px}.nd{transform-origin:150px 205px}.nl{transform-origin:150px 172px}.nm{transform-origin:150px 166px}.nf{transform-origin:150px 268px}.nq{transform-origin:202px 268px}
.nt{transform-box:fill-box;transform-origin:50% 88%}
.nb{animation:nnhun .42s ease-in-out infinite alternate}.nd{animation:nlac .5s ease-in-out infinite alternate}.nt.v{animation:nvay .16s linear infinite alternate}.nl{animation:nluoi .2s ease-in-out infinite alternate}.nm{animation:nmieng .15s ease-in-out infinite alternate}
.nt.lc{animation:nngon .26s ease-in-out infinite alternate}.nt.ch{animation:nchi .3s ease-in-out infinite alternate}.nn{animation:nnuoc .5s ease-in infinite}
@keyframes nnhun{from{transform:scale(1.03,.96)}to{transform:translateY(-16px) scale(.98,1.03)}}@keyframes nlac{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@keyframes nvay{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}@keyframes nluoi{from{transform:rotate(-13deg) scaleY(.86)}to{transform:rotate(13deg) scaleY(1.12)}}
@keyframes nmieng{from{transform:scaleY(.72)}to{transform:scaleY(1.04)}}@keyframes nngon{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}@keyframes nchi{from{transform:scale(.92)}to{transform:scale(1.18)}}@keyframes nnuoc{from{transform:none;opacity:1}to{transform:translateY(20px);opacity:0}}
.nh.g.p-cuoi svg{transform:scaleX(-1)}.nh.p-cuoi .nb{animation:ncuoi .15s ease-in-out infinite alternate}@keyframes ncuoi{from{transform:rotate(-4deg)}to{transform:translateY(-9px) rotate(3deg)}}
.nh.p-kinh .nb{animation-duration:.6s}.nh.p-kinh .nd{animation-duration:.6s}.nh.p-kinh .nk{animation:nkinh .9s .3s cubic-bezier(.3,1.4,.5,1) both}@keyframes nkinh{from{transform:translateY(-190px) rotate(-14deg)}to{transform:none}}
.nh.p-nhay .nb{animation:nmua .56s ease-in-out infinite alternate}.nh.p-nhay .nf{animation:nflo .56s ease-in-out infinite alternate}@keyframes nmua{0%{transform:translateX(-26px) skewX(9deg)}50%{transform:translateY(-14px)}to{transform:translateX(26px) skewX(-9deg)}}@keyframes nflo{0%,20%{transform:scaleX(-1)}80%,to{transform:scaleX(1)}}
.nh.p-treo{top:-10px;bottom:auto;transform:translateY(-130%)}.nh.p-treo svg{transform:rotate(180deg)}.nh.p-treo.h{animation:ntreo .8s cubic-bezier(.3,1.6,.5,1) both}.nh.p-treo.x{animation:ntreo .35s ease-in reverse both}@keyframes ntreo{from{transform:translateY(-130%)}to{transform:none}}
.nh.p-treo .nb{transform-origin:150px 350px;animation:ndu .7s ease-in-out infinite alternate}@keyframes ndu{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.nh.p-ngo{bottom:16vh}.nh.p-ngo.b{left:0;transform:translateX(-120%)}.nh.p-ngo.g{right:0;transform:translateX(120%)}.nh.p-ngo.b svg{transform:rotate(52deg)}.nh.p-ngo.g svg{transform:rotate(-52deg)}
.nh.p-ngo.b.h{animation:ngob 1.5s both}.nh.p-ngo.g.h{animation:ngog 1.5s both}.nh.p-ngo.b.x{animation:ngob .4s reverse both}.nh.p-ngo.g.x{animation:ngog .4s reverse both}
@keyframes ngob{0%{transform:translateX(-120%)}18%,52%{transform:translateX(-66%)}66%{transform:translateX(-46%)}78%{transform:translateX(2%)}to{transform:translateX(-10%)}}@keyframes ngog{0%{transform:translateX(120%)}18%,52%{transform:translateX(66%)}66%{transform:translateX(46%)}78%{transform:translateX(-2%)}to{transform:translateX(10%)}}
.nh.p-ca .nq{animation:nnem .7s ease-in-out infinite}@keyframes nnem{0%{transform:rotate(26deg)}45%{transform:rotate(-34deg)}to{transform:rotate(26deg)}}.nh.p-ca .cc{animation:nca .7s linear infinite}@keyframes nca{0%,40%{opacity:1}41%,85%{opacity:0}to{opacity:1}}
.nh.p-ngong{left:100%;right:auto;width:clamp(250px,32vw,430px);transform:none}.nh.p-ngong.h{animation:nngong var(--d) linear both}.nh.p-ngong.x{animation:nngong var(--d) linear both;opacity:0;transition:opacity .3s}@keyframes nngong{from{transform:none}to{transform:translateX(calc(-100vw - 115%))}}
.gb{animation:ngb .22s ease-in-out infinite alternate;transform-box:view-box;transform-origin:260px 420px}@keyframes ngb{from{transform:rotate(-3deg)}to{transform:translateY(-14px) rotate(3deg)}}.g1,.g2{transform-box:fill-box;transform-origin:60% 0;animation:nchay .22s ease-in-out infinite alternate}.g2{animation-direction:alternate-reverse}@keyframes nchay{from{transform:rotate(-34deg)}to{transform:rotate(34deg)}}.gc{transform-box:fill-box;transform-origin:10% 30%;animation:ncanh .16s linear infinite alternate}@keyframes ncanh{from{transform:rotate(-14deg)}to{transform:rotate(12deg)}}.p-ngong .nb{animation:none}
.nh q{quotes:none;position:absolute;bottom:101%;left:50%;width:max-content;max-width:min(74vw,340px);transform:translateX(-50%) rotate(-2deg);background:#fff8e4;color:#5b3a1e;border:3px solid #8a5f3a;border-radius:20px;padding:9px 18px;font:700 22px/1.25 Fraunces,Georgia,serif;text-align:center;text-wrap:balance}
.nh q::after{content:"";position:absolute;left:50%;bottom:-12px;width:18px;height:18px;margin-left:-9px;background:#fff8e4;border:solid #8a5f3a;border-width:0 3px 3px 0;transform:rotate(45deg)}
.nh.p-treo q{bottom:auto;top:104%}.nh.p-treo q::after{bottom:auto;top:-12px;transform:rotate(225deg)}
.nh.p-ngo q{bottom:92%;left:14%;transform:rotate(-2deg);animation:nhien .2s 1s both}.nh.p-ngo.g q{left:auto;right:14%}@keyframes nhien{from{opacity:0}}
.nh.p-ngong q{bottom:94%}
@media(max-width:600px){.nh q{font-size:18px;left:0;transform:rotate(-2deg)}.nh.g q{left:auto;right:0}.nh q::after{left:80px}.nh.g q::after{left:auto;right:80px}.nh.p-ngong q{left:50%;right:auto;transform:translateX(-50%)}}
.nca{position:fixed;left:0;top:0;width:0;height:0;z-index:9;pointer-events:none}.nca svg{position:absolute;overflow:visible;width:1px;height:1px}
.nca .bay{animation:nbay .42s linear both}@keyframes nbay{from{transform:translate(var(--x0),var(--y0)) scale(.8) rotate(0)}to{transform:translate(var(--x1),var(--y1)) scale(2.4) rotate(500deg)}}
.nca .bep{transform:translate(var(--x1),var(--y1));animation:nbep 2.3s both}@keyframes nbep{0%{transform:translate(var(--x1),var(--y1)) scale(.5)}6%{transform:translate(var(--x1),var(--y1)) scale(1.15)}12%,45%{transform:translate(var(--x1),var(--y1));opacity:1}to{transform:translate(var(--x1),calc(var(--y1) + 90px)) scaleY(1.25);opacity:0}}
@media(prefers-reduced-motion:reduce){.nh.h,.nh *{animation:none!important}.nh.h{transform:none!important}.nh.p-ngong.h{left:10px}}`;
/* vệt cà chua: vũng tròn méo, viền lượn, giọt văng rời, còn cuống xanh cho dễ nhận ra */
const BEP=()=>{const n=9,P=[];for(let i=0;i<n*2;i++){const a=i/n/2*6.283,r=(i%2?46:66+Math.random()*16);P.push([Math.cos(a)*r*1.12,Math.sin(a)*r*.92])}
 let d='';P.forEach((q,i)=>{const m=P[(i+1)%P.length],x=((q[0]+m[0])/2).toFixed(1),y=((q[1]+m[1])/2).toFixed(1);d+=i?`Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${x} ${y}`:`M${x} ${y}`});d+=`Q${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)} ${((P[0][0]+P[1][0])/2).toFixed(1)} ${((P[0][1]+P[1][1])/2).toFixed(1)}Z`;
 return `<g fill="#ee5a3c"><path d="${d}"/>${N([[-96,-30,8],[88,-48,10],[100,22,6],[-84,46,7],[34,-84,7],[-40,-80,5]],([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`)}</g><path d="M-44-6C-40-38 34-44 46-8C52 26-36 36-44-6Z" fill="#ff8a62"/><path d="M-36-22Q-22-36-4-36" stroke="#ffd2bd" stroke-width="7" stroke-linecap="round" fill="none"/><g fill="#ffe3a0">${N([[-24,2],[-6,14],[16,10],[30,-6],[12,-16]],([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="6.500" transform="rotate(${x*3} ${x} ${y})"/>`)}</g><g transform="translate(-8 -14) rotate(-18) scale(1.5)"><path d="M0-20L4-13L13-16L9-8L16-2L6-3L1 6L-4-3L-15-2L-9-8L-13-16L-4-13Z" fill="#4f9a3d"/><path d="M0-9q2-10 9-13" stroke="#3c7d2e" stroke-width="4" stroke-linecap="round" fill="none"/></g>`};
const css=h=>{if(h.querySelector('style'))return;const st=document.createElement('style');st.textContent=CSS;h.append(st)};
function nemCa(host,w,bep){const W=innerWidth,H=innerHeight,x0=w==='b'?W*.05+230:W*.95-60;[0,1,2].forEach(i=>setTimeout(()=>{if(host.dataset.p!=='ca')return;const c=document.createElement('div'),x1=W*(.24+i*.26+Math.random()*.06),y1=H*(.2+((i*2)%3)*.13);c.className='nca';c.style.cssText=`--x0:${x0}px;--y0:${H-200}px;--x1:${x1}px;--y1:${y1}px`;c.innerHTML=`<svg class="bay">${CA}</svg>`;host.append(c);setTimeout(()=>{c.innerHTML=`<svg class="bep"><g transform="scale(${W<600?.6:1})">${BEP()}</g></svg>`;bep&&bep()},420);setTimeout(()=>c.remove(),2720)},600+i*700))}
/* giây = độ dài giọng; trả về hàm cất nhân vật */
function dien(host,p,w,loi,lang,giay,bep){css(host);const e=document.createElement('div');e.className=`nh ${w} p-${p}`;const d=Math.max(4.2,giay+2);e.style.setProperty('--d',d+'s');e.innerHTML=svg(w,p)+'<q></q>';e.lastChild.lang=lang;e.lastChild.textContent=loi;host.append(e);host.dataset.p=p;
 void e.offsetWidth;e.classList.add('h');if(p==='ca')nemCa(host,w,bep);
 let xong=0;const cat=()=>{if(xong)return;xong=1;clearTimeout(h);if(host.dataset.p===p)host.dataset.p='';e.classList.remove('h');void e.offsetWidth;e.classList.add('x');if(p==='ngong')e.remove();else setTimeout(()=>e.remove(),390)};
 const h=setTimeout(cat,p==='ngong'?d*1000:Math.max(p==='ca'?2900:0,(giay+TRE[p]+.8)*1000));return cat}
const TRE={le:.25,cuoi:.25,mat:.25,heo:.25,kinh:.35,nhay:.25,treo:.4,ngo:1.05,ca:.3,ngong:.9};   // giọng bắt đầu sau mấy giây
return{TEN,TRE,dien,svg}})();

/* Khu vườn dùng chung cho trang chủ + mọi bài (Ms.Uyên (Pu) Classroom). window.VUON
   VUON.st                 lựa chọn đang lưu: v (vườn), troi sang|toi|gio, tet auto|on|off, roi many|few|off, canh on|off
   VUON.set(k,v)           đổi một lựa chọn (lưu trên máy, mọi cảnh tự vẽ lại)      VUON.onChange(f)
   VUON.canh(host,kieu)    gắn cảnh vào host: 'day' đủ khung · 'khung' khung ảnh bên phải · 'bai' dải đầu bài
   VUON.bang(host)         bảng chọn vườn, sáng/tối, đồ Tết (chế độ Giáo viên)    VUON.sfx(k)  tiếng tap pick ok no end win warn
   VUON.dung(x,y,n)        cánh hoa tung (đúng)               VUON.mua()   mây tới tưới cây (sai)
   VUON.bo(host)           bồ công anh đếm giờ, .set(0..1)    Màu cho bài học: biến --pv* trên <html> */
(()=>{
if(!window.VUON){
const GOC=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');CH.goc(GOC);
const LS={g(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const GD=CH.GD,CAP=[['rau','thu'],['tao','cam']],R=document.documentElement;
const KEY={v:['pu-vuon','rau',Object.keys(GD)],troi:['pu-troi','sang',['sang','toi','gio']],tet:['pu-tet','auto',['auto','on','off']],roi:['pu-snow','many',['many','few','off']],canh:['pu-canh-bai','on',['on','off']]};
const st={};for(const k in KEY){const[n,d,a]=KEY[k],x=LS.g(n,d);st[k]=a.includes(x)?x:d}
/* lựa chọn chung chị đặt cho cả web (pu-chung.js) đứng trên lựa chọn riêng của máy */
const tuChung=o=>{if(o)for(const k in KEY)if(KEY[k][2].includes(o[k]))st[k]=o[k]};try{tuChung(JSON.parse(LS.g('pu-chung','null')))}catch(e){}
/* mùng 1 Tết từng năm. Để "auto" thì đồ Tết tự hiện từ 1 tháng trước Tết tới rằm tháng Giêng */
const MUNG1=[[2027,1,6],[2028,0,26],[2029,1,13],[2030,1,3],[2031,0,23],[2032,1,11],[2033,0,31],[2034,1,19],[2035,1,8]];
const toiTet=()=>{const d=new Date(),h=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());for(const m of MUNG1){const n=Math.round((Date.UTC(...m)-h)/864e5);if(n>=-14)return n}return 999};
const laTet=()=>st.tet==='on'||(st.tet==='auto'&&toiTet()<=31),laToi=()=>{const h=new Date().getHours();return st.troi==='toi'||(st.troi==='gio'&&(h>=18||h<6))};
const V=window.VUON={st,GD,CH,toiTet,get tet(){return laTet()},get toi(){return laToi()},get vuon(){return GD[st.v]},get dem(){const n=CH.dem(GD[st.v]);return{paper:n[0],card:n[1],soft:n[2],line:n[3],mut:n[4],ink:'#f6f3e2'}}};
const nghe=[];V.onChange=f=>nghe.push(f);
V.set=(k,v)=>{if(!KEY[k]||!KEY[k][2].includes(v))return;st[k]=v;LS.s(KEY[k][0],v);ap()};
V.chung=o=>{const cu=JSON.stringify(st);tuChung(o);if(JSON.stringify(st)!==cu)ap()};
V.goc=GOC;
/* ---------- màu cho bài học: bản nền sáng, chỉ đổi theo vườn ---------- */
const MAU={
 rau:{red:'#b93a28',redd:'#8f2a1c',soft:'#cfe8ea',soft2:'#a9d5d8',grn:'#3f7a40',grnd:'#2c5a38'},
 thu:{red:'#b5472b',redd:'#8a3119',soft:'#fbdfb4',soft2:'#f3c786',grn:'#4b7a3c',grnd:'#3a5a2e'},
 tao:{red:'#bd3228',redd:'#92241d',soft:'#d3e8f6',soft2:'#aed3ea',grn:'#3f7a45',grnd:'#2c5a3a'},
 cam:{red:'#c04f26',redd:'#933a18',soft:'#ffe3b3',soft2:'#f8cb80',grn:'#3f7d4a',grnd:'#2a5c40'}};
const ba=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',');
function mauBai(){const g=GD[st.v],m=MAU[st.v],b={ink:g.ui[1],cac:g.ui[1],mut:g.ui[2],red:m.red,redd:m.redd,hong:'#fde7de',hong2:'#f7cdbd',nen:g.ui[0],nen2:'#fffdf6',soft:m.soft,soft2:m.soft2,vang:'#f7c65b',phu:'#f0b03a',grn:m.grn,grnd:m.grnd,la:'#e6f4d4',la2:'#c5e3a0'};
 for(const k in b){R.style.setProperty('--pv-'+k,b[k]);R.style.setProperty('--pv-'+k+'3',ba(b[k]))}}
/* ---------- cảnh ---------- */
const CSS=`:host{display:block}
.vr{position:absolute;inset:0;overflow:hidden}
.vr.tran{overflow:visible}
svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.vr.tran svg{overflow:visible}
[data-tet="0"] .dtet{display:none}
.s-night,.glow{opacity:0;transition:opacity 1.2s}[data-n="1"] :is(.s-night,.glow){opacity:1}
.ff{animation:ff 7s var(--d) ease-in-out infinite}.cl{animation:cl 70s ease-in-out infinite alternate}.cl.b{animation-duration:110s}.brd{animation:brd 60s linear infinite}
.fly{animation:fly 19s var(--d) ease-in-out infinite}.flap{animation:flap .5s ease-in-out infinite}.sw{animation:sw 5s ease-in-out infinite}.fw{animation:fw 4.5s var(--d) ease-out infinite}
.nen{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%;pointer-events:none}.nen.day{object-fit:contain}
.nen.mid{transform-origin:50% 74%;animation:nga 6.5s ease-in-out infinite}.nen.fg{transform-origin:50% 100%;animation:nga 7.5s -2s ease-in-out infinite}
.nen:is(.mid,.fg){left:-.6%;width:101.2%;max-width:none}
.wk{transform:translateX(300px);animation:wk var(--t) var(--d) linear infinite}.wk .lg{animation:lg 1.3s var(--d) ease-in-out infinite}.bb{animation:bb 1.3s ease-in-out infinite}.wh{animation:wh 3s linear infinite}
.lay{animation:lay 6.5s var(--d) ease-in-out infinite}.cc{animation:cc 6.5s linear infinite}
.roi{animation:roi var(--t) var(--d) linear infinite}.lat{animation:lat 4.4s var(--d) ease-in-out infinite}
.ne{transform-box:fill-box;transform-origin:center}[data-roi=off] .roi{display:none}[data-roi=few] .roi-g:nth-child(3n+1) .roi,[data-roi=few] .roi-g:nth-child(3n+2) .roi{display:none}
.gio{stroke-dasharray:32 103;stroke-dashoffset:0;opacity:0;animation:gio 12s var(--d) ease-in infinite}.gn{animation:gn 1s var(--d) linear infinite}
.duoi{animation:duoi 3.4s ease-in-out infinite;transform-origin:14px -6px}.nhay{animation:nhay 6s var(--d) infinite}
.toi{opacity:0;transition:opacity 1.2s;mix-blend-mode:multiply;-webkit-mask:var(--m) 50% 100%/cover no-repeat;mask:var(--m) 50% 100%/cover no-repeat}.day-t{-webkit-mask-size:contain;mask-size:contain}[data-n="1"] .toi{opacity:1}
.dem{display:none}[data-n="1"] .dem{display:inline}[data-n="1"] .ngay{display:none}[data-n="1"] .life{opacity:.35}[data-tet="1"] .nt{display:none}
.hl{transition:filter 1.2s}[data-n="1"] .hl{filter:brightness(.55) saturate(.8) hue-rotate(12deg)}
.nguoi,.thu{pointer-events:all;cursor:pointer;outline:none}.nguoi:focus-visible>rect,.thu:focus-visible>rect{stroke:#c4571a;stroke-width:4;rx:16}
.vay{opacity:0}.dung .vay{opacity:1;animation:vay .55s ease-in-out infinite alternate}
.wk.dung{animation-play-state:paused}.wk.dung :is(.lg,.wh,.bb){animation:none}.nhun{animation:nhun .5s ease-out 2;transform-box:fill-box;transform-origin:50% 100%}
.vr.nghi *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.roi,.gio,.gn{display:none}}
.vr.bai>*{--w:max(100vw,1000px);width:var(--w);height:calc(var(--w)*.5625);inset:auto;left:0;top:calc(var(--cao,212px) - var(--w)*.488)}
@keyframes ff{0%,100%{opacity:0;transform:none}30%{opacity:.95}55%{opacity:.3;transform:translate(26px,-34px)}80%{opacity:.9;transform:translate(-14px,-52px)}}
@keyframes cl{to{transform:translateX(150px)}}
@keyframes brd{from{transform:translate(-560px,60px)}to{transform:translate(1300px,-60px)}}
@keyframes fly{25%{transform:translate(60px,-46px) rotate(14deg)}50%{transform:translate(130px,-10px) rotate(-8deg)}75%{transform:translate(50px,30px) rotate(10deg)}}
@keyframes flap{50%{transform:scaleX(.35)}}
@keyframes sw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes fw{0%{transform:scale(.1);opacity:0}15%{opacity:1}55%{transform:scale(1);opacity:.9}80%,100%{transform:scale(1.1);opacity:0}}
@keyframes wk{0%{transform:translateX(var(--a))}48.5%{transform:translateX(var(--b))}50%{transform:translateX(var(--b)) scaleX(-1)}98.5%{transform:translateX(var(--a)) scaleX(-1)}100%{transform:translateX(var(--a))}}
@keyframes lg{0%,100%{transform:rotate(20deg)}50%{transform:rotate(-20deg)}}
@keyframes bb{0%,50%,100%{transform:none}25%,75%{transform:translateY(-3px) rotate(.8deg)}}
@keyframes wh{to{transform:rotate(360deg)}}
@keyframes lay{0%,100%{transform:rotate(calc(1deg*var(--g)))}35%{transform:rotate(calc(-5deg*var(--g)))}50%{transform:rotate(calc(-2deg*var(--g)))}62%{transform:rotate(calc(-6deg*var(--g)))}}
@keyframes cc{0%{transform:rotate(0)}40%{transform:rotate(-900deg)}100%{transform:rotate(-1440deg)}}
@keyframes roi{0%{transform:none;opacity:0}6%{opacity:1}45%{transform:translate(calc(var(--x)*.35),420px)}60%{transform:translate(calc(var(--x)*1.2),540px)}92%{opacity:1}100%{transform:translate(calc(var(--x)*1.6),930px);opacity:0}}
@keyframes lat{0%,100%{transform:rotate(0) scaleX(1)}25%{transform:rotate(70deg) scaleX(.4)}50%{transform:rotate(160deg) scaleX(1)}75%{transform:rotate(250deg) scaleX(.5)}}
@keyframes gio{0%{stroke-dashoffset:0;opacity:0}4%{opacity:.75}20%{opacity:.7}26%,100%{stroke-dashoffset:-135;opacity:0}}
@keyframes gn{0%{transform:none;opacity:1}100%{transform:translate(14px,58px);opacity:0}}
@keyframes duoi{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(12deg)}}
@keyframes nhay{0%,70%,82%,94%,100%{transform:none}76%,88%{transform:translateY(-12px)}}
@keyframes nga{0%,100%{transform:skewX(.25deg)}35%{transform:skewX(-1.1deg)}50%{transform:skewX(-.6deg)}62%{transform:skewX(-1.3deg)}}
@keyframes vay{from{transform:rotate(-14deg)}to{transform:rotate(20deg)}}
@keyframes nhun{40%{transform:translateY(-12px) scale(.98,1.03)}}`;
const HOST=[],io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{const r=e.target.shadowRoot&&e.target.shadowRoot.querySelector('.vr');if(r)r.classList.toggle('nghi',!e.isIntersecting)})):null;
const tetDefs=()=>{if(!laTet()||!window.TET)return '';TET.put();const d=document.getElementById('tt-defs');return d?d.innerHTML:''};
const DEFS=()=>`<svg style="width:0;height:0" aria-hidden="true"><defs>${CH.defs()}</defs></svg>`+tetDefs();
function ve(h){const s=st.v,kho=h.kieu==='khung';thoiChao&&thoiChao();const x=kho?CH.hold(s):CH.scene(s);
 h.el.shadowRoot.innerHTML=`<style>${CSS}</style><div class="vr ${h.kieu}${kho?' tran':''}" data-s="${s}">${x}</div>${DEFS()}`;co(h)}
const co=h=>{const r=h.el.shadowRoot.querySelector('.vr').dataset;r.n=laToi()?1:0;r.tet=laTet()?1:0;r.roi=st.roi};
V.canh=(el,kieu='day')=>{const h={el,kieu};if(!el.shadowRoot)el.attachShadow({mode:'open'});HOST.push(h);ve(h);if(io)io.observe(el);
 for(const k of['click','keydown'])el.shadowRoot.addEventListener(k,e=>{const g=e.target.closest&&e.target.closest('.nguoi,.thu');if(!g||(k==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();e.stopPropagation();chao(g)});
 return ()=>{const i=HOST.indexOf(h);if(i>=0)HOST.splice(i,1);if(io)io.unobserve(el);el.remove()}};
/* gradient dùng cho chậu cây, bông hoa ngoài trang */
V.put=()=>{let d=document.getElementById('vn-defs');if(!d){d=document.createElement('div');d.id='vn-defs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';(document.body||R).prepend(d)}d.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>${CH.defs()}</defs></svg>`};
/* một chậu cây (0–9) để đặt ngoài trang */
V.chau=i=>{const x=CH.spot(st.v,i);clearTimeout(V.chau.t);V.chau.t=setTimeout(V.put,0);return x};
let tr='';
function ap(){const D=R.dataset,n=st.v+laTet();D.tet=laTet()?1:0;if(window.VUON_NHA){D.s=st.v;D.n=laToi()?1:0;D.roi=st.roi}mauBai();if(window.TET&&TET.doi){V.put();TET.doi(laTet(),{de:`<g transform="translate(100 244) scale(1.12)">${VE.O.chau('#e8744f',36,40)}<g transform="translate(0 -36)">${VE.P.duong(130,'#f9bf27',1)}</g></g>`,tet:`<g transform="translate(35 146) scale(1.05)">${VE.P.carot(1)}</g>`})}
 HOST.forEach(h=>{if(n!==tr)ve(h);else co(h)});tr=n;nghe.forEach(f=>{try{f(st)}catch(e){console.error(e)}});veBang()}
/* theo giờ: tới 18 giờ tự lên đèn */
let cu=laToi();setInterval(()=>{if(laToi()!==cu){cu=laToi();ap()}},60000);
/* ---------- tiếng ---------- */
let AC=null,GF=null,chuoi=0;const BUF={};
const vol=()=>Math.max(0,Math.min(1,+LS.g('pu-fx-vol','80')/100));
V.volFx=v=>{if(v!==undefined){LS.s('pu-fx-vol',Math.round(v));if(GF)GF.gain.value=vol()}return Math.round(vol()*100)};
function ac(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();GF=AC.createGain();GF.gain.value=vol();GF.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
const tai=n=>BUF[n]=BUF[n]||fetch(GOC+'a/s-'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>ac().decodeAudioData(b,ok,no))).catch(()=>{delete BUF[n]});
/* tiếng mới tới thì tiếng trước nhỏ dần rồi tắt, bấm liên tục không bị chồng tiếng (chị dặn 30/12: chồng nhau rất nhức đầu) */
let dangKeu=null,luotKeu=0;
async function keu(n,rieng){try{ac()}catch(e){return}const id=rieng?0:++luotKeu,b=await tai(n);if(id&&id!==luotKeu&&/tap|pick/.test(n))return;if(!b){const t=window.TET&&TET.snd[{ok3:'ok',oktet:'ok'}[n]||n];if(t)t();return}
 const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime;s.buffer=b;s.connect(g).connect(GF);if(!rieng){if(dangKeu){dangKeu.g.gain.setTargetAtTime(0,t,.07);try{dangKeu.s.stop(t+.5)}catch(e){}}dangKeu={s,g}}s.start()}
V.sfx=k=>{const t=laTet();
 if(k==='ok'){chuoi++;return keu(chuoi%3===0?'ok3':t?'oktet':'ok')}
 if(k==='no'){chuoi=0;if(t&&window.TET&&TET.snd.no){TET.snd.no();return}return keu('no')}
 if(k==='warn'&&window.TET){TET.snd.warn();return}
 return keu(k)};
addEventListener('pointerdown',()=>{try{ac();['tap','ok','no','pick'].forEach(tai)}catch(e){}},{once:true,capture:true});
/* ---------- bấm vào người, con vật ---------- */
const CHAO={ong:['Hello there! Welcome to my garden.',"Good to see you! It is a lovely day, isn't it?",'Learn a little every day, and you will grow, just like my plants!'],ba:['Hello, my dear! How are you today?','Would you like some fresh fruit?','Take your time, my dear. Good things grow slowly.'],trai:['Hi there! Nice to see you!','Hello! What are you going to learn today?','High five! You can do it!'],gai:['Hi! What a beautiful day!','Hello! I love this garden!','Good luck with your lesson!']},luot={};
let thoiChao=null;
function chao(g){thoiChao&&thoiChao();const w=g.dataset.ng,di=g.closest('.wk')||g;let t=g.dataset.thu,au=null;
 di.classList.add('dung');g.classList.remove('nhun');void g.getBoundingClientRect();g.classList.add('nhun');
 const r=(g.querySelector('rect')||g).getBoundingClientRect(),b=document.createElement('div');b.className='vn-loi';b.setAttribute('role','status');
 if(w){const i=luot[w]=((luot[w]??-1)+1)%CHAO[w].length;t=CHAO[w][i];au=new Audio(`${GOC}v/ch-${w}-${i}.mp3`);au.play().catch(()=>{})}else V.sfx('pick');
 b.textContent=t;document.body.append(b);const W=R.clientWidth,m=b.offsetWidth/2+8,x0=r.left+r.width/2,x=Math.min(W-m,Math.max(m,x0));
 b.style.left=x+scrollX+'px';b.style.top=Math.max(b.offsetHeight+6,r.top-6)+scrollY+'px';b.style.setProperty('--mui',Math.max(-m+34,Math.min(m-34,x0-x))+'px');
 const het=()=>{clearTimeout(h);b.remove();di.classList.remove('dung');g.classList.remove('nhun');au&&au.pause();thoiChao=null},h=setTimeout(het,w?5600:2200);thoiChao=het}
/* ---------- đúng: cánh hoa và lá rơi (roi.js) · sai: nhánh cây khô rơi, hai bạn nhỏ hiện ra trêu (nhoc.js) ---------- */
const it=matchMedia('(prefers-reduced-motion: reduce)');let FX=null;
const fx=()=>{if(FX&&FX.isConnected)return FX.shadowRoot;FX=document.createElement('div');FX.className='pu vn-fx';FX.style.cssText='position:fixed;inset:0;z-index:2147483200;pointer-events:none;overflow:hidden';FX.setAttribute('aria-hidden','true');FX.attachShadow({mode:'open'});document.body.append(FX);return FX.shadowRoot};
const FXC='<style>#r .ne{transform-box:fill-box;transform-origin:center}#r svg{position:absolute;overflow:visible;left:0;top:0;will-change:transform}</style><div id="r"></div><div id="n"></div>';
const lop=k=>{const r=fx();if(!r.firstChild)r.innerHTML=FXC;return r.getElementById(k)};
const RO=window.VUON_ROI,NH=window.VUON_NHOC;RO.dat(()=>lop('r'),()=>st.v);
VUON_CHAM.goc(()=>FX&&FX.isConnected?FX.shadowRoot:null);VUON_CHAM.goc(()=>({querySelectorAll:q=>HOST.flatMap(h=>{const r=h.el.shadowRoot.querySelector('.vr');return r&&!r.classList.contains('nghi')?[...r.querySelectorAll(q)]:[]})}));V.keuBung=()=>keu('tap');
let dungLuc=0;
V.dung=(x,y,n=16)=>{cui();const t=Date.now();if(t-dungLuc<600||it.matches||document.hidden)return;dungLuc=t;RO.hoa(n>30?60:36)};
/* câu trêu: [b = cậu nhóc, g = cô nhóc, lời, trò riêng nếu có], tiếng vuon/v/tr-<vi|en>-<số>.mp3 */
const TR={"vi": [["b", "Lêu lêu lêu, sai rồi nha!"], ["g", "Lêu lêu, hụt mất rồi nè!"], ["b", "Ha ha ha! Trật lất rồi kìa!"], ["g", "Hi hi hi! Suýt trúng luôn á!"], ["b", "Đố bạn chọn đúng đó!"], ["g", "Lêu lêu lêu, đọc kỹ đề chưa vậy ta?"], ["b", "Ê ê, cành khô rụng đầy đầu kìa!"], ["g", "Trời ơi, đoán mò phải không?"], ["b", "Hù! Hết hồn chưa!", "ngo"], ["g", "Ném cà chua nè!", "ca"], ["b", "Né ra, né ra, ngỗng tới nè!", "ngong"], ["g", "Không không không, sai rồi nha!", "kinh"], ["b", "Ủa, sao lộn ngược hết trơn vậy?", "treo"]], "en": [["b", "Ha ha ha ha! Missed it!"], ["g", "Nah nah nah nah nah nah!"], ["b", "Nah nah nah nah! You missed!"], ["g", "Ha ha ha ha! Oopsie daisy!"], ["b", "Ha ha ha! Nice try, silly billy!"], ["g", "Hee hee hee! So close!"], ["b", "Ha ha ha ha ha ha ha!"], ["g", "Nah nah nah nah! Try again!"], ["g", "Boo! I got you! Ha ha ha!", "ngo"], ["b", "Tomato time! Splat!", "ca"], ["g", "Honk honk! Out of my way!", "ngong"], ["b", "No, no, no! Not that one!", "kinh"], ["g", "Look! I am upside down! Hee hee hee!", "treo"]]};
let tuiTro=[],tuiCau={},luotTr=0,catNhoc=null,auTr=null,giuTr=0,saiLuc=0;
const xao=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const layCau=(l,w,loc)=>{const k=l+w;let T=tuiCau[k];if(!T||!T.length)T=tuiCau[k]=xao(TR[l].map((t,i)=>i).filter(i=>TR[l][i][0]===w&&!TR[l][i][2]));const j=loc?T.findIndex(i=>loc.test(TR[l][i][1])):0;return T.splice(Math.max(0,j),1)[0]};
/* bài đang đọc (mp3, giọng máy, bài nghe) thì hai bạn nhỏ chỉ làm trò, không nói đè */
const DOC=new Set(),MP=HTMLMediaElement.prototype,choi=MP.play;MP.play=function(){if(!this.loop&&this!==auTr){DOC.forEach(a=>{if(a.paused||a.ended)DOC.delete(a)});DOC.add(this)}return choi.apply(this,arguments)};
const dangDoc=()=>(window.speechSynthesis&&speechSynthesis.speaking)||[...DOC].some(a=>!a.paused&&!a.ended&&!a.muted&&a.volume>0);
function cui(){clearInterval(giuTr);if(auTr){auTr.pause();auTr=null}if(catNhoc){catNhoc();catNhoc=null}}
/* đủ 10 trò mới lặp lại; cậu nhóc và cô nhóc thay phiên; tiếng Việt, tiếng Anh xen kẽ */
V.treu=tro=>{if(!tro){if(!tuiTro.length)tuiTro=xao(Object.keys(NH.TEN));tro=tuiTro.shift()}
 const l=['vi','en','en','vi'][luotTr%4];let w='bg'[luotTr%2],i;luotTr++;const r=TR[l].findIndex(t=>t[2]===tro);
 if(r>=0&&(/^(ngo|ngong|ca)$/.test(tro)||luotTr%3)){i=r;w=TR[l][r][0]}else i=layCau(l,w,tro==='cuoi'?/ha ha|hi hi|hee/i:null);
 cui();const a=auTr=new Audio(`${GOC}v/tr-${l}-${i}.mp3`),dien=d=>{if(auTr!==a||catNhoc)return;catNhoc=NH.dien(lop('n'),tro,w,TR[l][i][1],l,d,()=>keu('bep',1));let t0=Date.now(),da=0;
  giuTr=setInterval(()=>{if(auTr!==a)return clearInterval(giuTr);const t=(Date.now()-t0)/1000;if(dangDoc()){a.pause();da=1;clearInterval(giuTr);return}if(!da&&t>=NH.TRE[tro]){da=1;a.volume=Math.min(1,vol()*1.1);a.play().catch(()=>{})}if(t>9)clearInterval(giuTr)},70)};
 a.preload='auto';a.onloadedmetadata=()=>dien(isFinite(a.duration)?a.duration:2);setTimeout(()=>dien(2),700);a.load()};
V.mua=()=>{const t=Date.now();if(t-saiLuc<700||it.matches||document.hidden)return;saiLuc=t;RO.canh();V.treu()};
/* ---------- bồ công anh đếm giờ ---------- */
V.bo=host=>{const N=36,h=document.createElement('span');h.style.cssText='display:block;width:104px;height:128px;margin:0 auto 4px';h.attachShadow({mode:'open'}).innerHTML=`<style>svg{width:100%;height:100%;overflow:visible}.hat{transition:transform 3.4s ease-out,opacity 3s}.hat.x{transform:translate(var(--x),var(--y)) rotate(40deg);opacity:0}</style>`+CH.dande(N);host.prepend(h);
 return{set(f){const c=Math.ceil(Math.max(0,Math.min(1,f))*N);h.shadowRoot.querySelectorAll('.hat').forEach((e,i)=>e.classList.toggle('x',i>=c))}}};
/* ---------- bảng chọn vườn, trời, Tết, lá rơi: đặt trong chế độ Giáo viên ở trang chủ ---------- */
const nut=(k,a)=>`<div class="r">${a.map(([v,t])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${st[k]===v}">${t}</button>`).join('')}</div>`;
let bang=null;function veBang(){if(!bang||!bang.isConnected)return;bang.shadowRoot.querySelector('div').innerHTML=`<div class="g">${CAP.flat().map(k=>`<button data-k="v" data-v="${k}" aria-pressed="${k===st.v}"><img src="${GOC}img/v-${k}.jpg" alt="">${GD[k].ten}</button>`).join('')}</div>
 <h3>Trời</h3>${nut('troi',[['sang','Buổi sáng'],['toi','Buổi tối'],['gio','Theo giờ thật']])}
 <h3>Trang trí Tết</h3>${nut('tet',[['auto','Tự bật khi gần Tết'],['on','Bật'],['off','Tắt']])}
 <h3>Lá và hoa rơi</h3>${nut('roi',[['many','Nhiều'],['few','Ít'],['off','Tắt']])}
 <h3>Dải vườn ở đầu mỗi bài học</h3>${nut('canh',[['on','Hiện'],['off','Ẩn']])}`}
V.bang=host=>{bang=host;if(!host.shadowRoot){const r=host.attachShadow({mode:'open'});r.innerHTML=`<style>*{box-sizing:border-box}h3{margin:20px 0 8px;font:700 1.15rem/1.2 Fraunces,Georgia,serif}
 button{font:800 16px/1.3 Nunito,"Be Vietnam Pro",system-ui,sans-serif;color:inherit;border:0;border-radius:99px;background:var(--soft);min-height:44px;padding:6px 18px;cursor:pointer}button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.r{display:flex;flex-wrap:wrap;gap:8px}[aria-pressed=true]{background:var(--a2);color:#fff}
 .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}.g button{padding:0 0 10px;border-radius:20px;overflow:hidden;font:700 1.08rem Fraunces,Georgia,serif}.g img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;margin-bottom:8px}.g [aria-pressed=true]{outline:4px solid var(--a2)}</style><div></div>`;
  r.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;V.sfx('pick');V.set(b.dataset.k,b.dataset.v)})}veBang()};
/* ---------- chữ kiểu + CSS dùng ngoài trang ---------- */
const s=document.createElement('style');s.textContent=(window.VUON_NHA?CH.css():'')+`html[data-tet="0"] .dtet{display:none}
.vn-loi{position:absolute;z-index:2147481500;transform:translate(-50%,-100%);background:#fffefb;color:#33291f;border-radius:20px;padding:10px 18px;font:800 17px/1.35 Nunito,"Be Vietnam Pro",sans-serif;width:max-content;max-width:min(270px,70vw);text-align:center;box-shadow:0 8px 22px #2a142044;animation:vn-loi .3s cubic-bezier(.3,1.6,.5,1)}.vn-loi::after{content:"";position:absolute;left:calc(50% + var(--mui,0px));bottom:-9px;width:18px;height:18px;margin-left:-9px;background:inherit;transform:rotate(45deg);border-radius:0 0 4px 0}@keyframes vn-loi{from{opacity:0;transform:translate(-50%,-80%) scale(.7)}}`;
document.head.append(s);
if(!document.getElementById('vn-font')){const l=document.createElement('link');l.id='vn-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&family=Nunito:wght@500;700;800;900&display=swap';document.head.append(l)}
ap();
}})();
