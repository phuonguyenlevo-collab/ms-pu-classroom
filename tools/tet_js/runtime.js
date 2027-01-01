/* Theme Tết mai vàng dùng chung cho trang chủ + mọi bài (Ms.Uyên (Pu) Classroom)
   TET.ic(id)      hình SVG: mai, nu, den, lixi, tet, dua, phao, trong, but, quat, en, heo, neu, de, co, k500, dola, xu
   TET.tree(n)     cây mai thay cây thông: n bông (class .lt, thêm .on là nở), #glow = 1 thì có pháo hoa + băng chúc Tết
   TET.money(n)    tiền lì xì rơi (đúng)      TET.goat()  chú dê phun cỏ / lè lưỡi (sai)
   TET.snd.*       âm thanh Tết: tap pick ok win no end warn     TET.rain(canvas,opt)  hoa mai rơi, né theo chuột */
(function(){
if(window.TET)return;
/*ART*/
const PM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const sv=(vb,h,c='',x='')=>`<svg class="${c}" viewBox="${vb}" aria-hidden="true" ${x}>${h}</svg>`;
const CSS=`.tt-an{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483250;will-change:transform}.tt-an svg{display:block;width:100%;height:100%;overflow:visible}
.tt-de{position:fixed;right:2vw;bottom:0;z-index:2147483300;pointer-events:none;transform:translateY(110%)}.tt-de>svg{display:block;width:100%;height:auto;overflow:visible}
.tt-say{position:absolute;right:86%;top:0;white-space:nowrap;background:#fffdf4;color:#5a1a0a;border:3px solid #5a1a0a;border-radius:18px 18px 4px 18px;padding:7px 15px;font:900 19px/1.25 "Be Vietnam Pro",system-ui,sans-serif;opacity:0;transform:scale(.5);transform-origin:right bottom;transition:opacity .2s,transform .25s cubic-bezier(.3,1.6,.6,1)}.tt-say.on{opacity:1;transform:none}
svg.tt-tree{border-radius:22px;overflow:hidden}svg.tt-tree .lt{transform:scale(0);filter:none!important;transition:transform .7s cubic-bezier(.3,1.7,.5,1)}svg.tt-tree .lt.on{transform:none}svg.tt-tree .phg{opacity:0;transition:opacity .6s}svg.tt-tree #glow[opacity="1"]~.phg{opacity:1}
.clock:has(svg.tt-tree){background:linear-gradient(180deg,#b3121a,#c8161d 70%,#d9322a)}.clock:has(svg.tt-tree) h1{color:#ffdf7a}.clock:has(svg.tt-tree) .sub{opacity:1;color:#fff1cf}.clock:has(svg.tt-tree) .cmsg{color:#ffdf7a}.clock:has(svg.tt-tree) .cane i{background:repeating-linear-gradient(-45deg,#fff6d8 0 12px,#ffc21a 12px 24px)}.clock:has(svg.tt-tree) .cb.main{background:#ffc21a;border-color:#ffc21a;color:#5a1a0a}.clock:has(svg.tt-tree) .digits.warn{color:#ffd453}.clock:has(svg.tt-tree) .digits.end{color:#ffdf7a}
.tt-e{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em}
html[data-tet="0"] .tt-do{display:none}html[data-tet="0"] .tt-dat{fill:#86ba5f}html[data-tet="0"] svg.tt-tree #tt-ck stop{stop-color:#e4f3ee}html[data-tet="0"] .clock:has(svg.tt-tree){background:linear-gradient(180deg,#2c5a38,#3f7a40 70%,#4f8f4a)}html[data-tet="0"] .clock:has(svg.tt-tree) .cane i{background:repeating-linear-gradient(-45deg,#fffdf4 0 12px,#8cc152 12px 24px)}
@media(prefers-reduced-motion:reduce){svg.tt-tree .lt{transition:none}}`;
const st=document.createElement('style');st.textContent=CSS;(document.head||document.documentElement).appendChild(st);
const put=()=>{if(document.getElementById('tt-defs'))return;const d=document.createElement('div');d.id='tt-defs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML=DEFS();document.body.insertBefore(d,document.body.firstChild)};
document.body?put():document.addEventListener('DOMContentLoaded',put);
const VB={mai:'-50 -50 100 100',co:'-60 -60 120 120',cobep:'-150 -150 300 300',xu:'-30 -30 60 60'};
const ic=(id,c='',s='')=>`<svg class="${c}" ${s?`style="${s}"`:''} aria-hidden="true"><use href="#tt-${id}" width="100%" height="100%"/></svg>`;

/* ---------- cây mai đếm giờ ---------- */
function tree(n=35){const g=cayHoa('mai',26,{s:50,col:'#5b3520',hi:'#94613a'});const p=g.p.slice(0,n);
  return `<svg class="tree tt-tree" viewBox="0 0 560 560" role="img" aria-label="Cây mai nở hoa dần theo thời gian"><defs><linearGradient id="tt-ck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><rect width="560" height="560" fill="url(#tt-ck)"/><circle cx="280" cy="220" r="200" fill="#fffbe6" opacity=".7"/><circle id="glow" cx="280" cy="215" r="225" fill="#ffd453" opacity="0"/><path class="tt-dat" d="M0 500Q280 476 560 500V560H0Z" fill="#c8161d"/>${g.t}${g.buds}${p.map((q,i)=>{const s=50*(.75+q[2]*.45)*(n<50?1.18:1);return `<g class="lt" data-l="${i}" style="transform-origin:${f1(q[0])}px ${f1(q[1])}px">${U('mai',q[0]-s/2,q[1]-s/2,s,s)}</g>`}).join('')}${chau(280,418,150,88,'do')}<g class="tt-do">${U('dua',50,430,104,96)}${U('tet',408,404,56,120)}${U('tet',454,414,52,111)}</g><g class="phg">${bong(110,100,70,'#ff5b4d','#e08a00')}${bong(450,90,78,'#e2437f','#e08a00')}${bong(285,66,52,'#2f9a6a','#ff5b4d',14)}<g class="tt-do" transform="translate(280 505) rotate(-3)"><rect x="-205" y="-46" width="410" height="84" rx="16" fill="#c8161d" stroke="#ffd25e" stroke-width="5"/><text text-anchor="middle" y="14" font-family="Great Vibes,cursive" font-size="42" fill="#ffe9a6">Chúc Mừng Năm Mới</text></g></g></svg>`}

/* ---------- đúng: lì xì, tiền 500.000, đô la rơi ---------- */
let mT=0;
function money(n=18){const now=Date.now();if(PM()||now-mT<500||document.hidden)return;mT=now;const W=innerWidth,H=innerHeight;n=Math.min(60,Math.round(n*(W<600?.6:1)));
  const K=['lixi','k500','dola','lixi','k500','xu'];const box=document.createElement('div');box.setAttribute('aria-hidden','true');document.body.appendChild(box);let mx=0;
  for(let i=0;i<n;i++){const k=K[i%6],e=document.createElement('div'),z=.75+Math.random()*.5,w=(k==='lixi'?54:k==='xu'?34:104)*z,h=k==='lixi'?w*1.3:k==='xu'?w:w*.47;e.className='tt-an';e.style.width=w+'px';e.style.height=h+'px';
    e.innerHTML=ic(k);box.appendChild(e);const x=(i+Math.random())/n*W-w/2,sw=(Math.random()*2-1)*90,r=Math.random()*60-30,r2=r+(Math.random()*2-1)*200,d=1500+Math.random()*1300,dl=Math.random()*450,fl=k==='lixi'?0:360*(Math.random()<.5?-1:1);mx=Math.max(mx,d+dl);
    e.animate([{transform:`translate(${x}px,${-h-60}px) rotate(${r}deg) rotateX(0deg)`},{transform:`translate(${x+sw}px,${H*.5}px) rotate(${(r+r2)/2}deg) rotateX(${fl/2}deg)`,offset:.5},{transform:`translate(${x-sw*.3}px,${H+h+60}px) rotate(${r2}deg) rotateX(${fl}deg)`}],{duration:d,delay:dl,easing:'linear',fill:'both'})}
  setTimeout(()=>box.remove(),mx+100)}

/* ---------- sai: chú dê phun cỏ hoặc lè lưỡi ---------- */
let gB=false,gM=Math.random()<.5?0:1;
const SAY=[['Bê ê ê! Sai rồi nha!','Phụt! Ăn cỏ hông nè?','Ê ê, cỏ nè!'],['Lêu lêu! Sai rồi nha!','Bê ê ê! Trật lất rồi!','Lêu lêu! Thử lại đi!']];
function deSVG(m){let s=document.getElementById('tt-de').innerHTML;
  /* thay mặt: miệng há phun cỏ, hoặc nhắm một mắt lè lưỡi */
  const i=s.lastIndexOf('<path',s.lastIndexOf('<use')-1),j=s.indexOf('<use',i);
  const mouth=m?`<path d="M82 133Q100 143 118 133Q117 152 100 153Q83 152 82 133Z" fill="#7a2017"/><g class="luoi" style="transform-origin:100px 141px"><path d="M90 140H110V170Q110 183 100 183Q90 183 90 170Z" fill="#ff6f7d" stroke="#d63f55" stroke-width="2"/><path d="M100 144V172" stroke="#d63f55" stroke-width="2"/></g>`
   :`<ellipse cx="100" cy="143" rx="14" ry="12" fill="#7a2017"/><g transform="translate(100 146) scale(.36)">${dam(4,14,6,44,7)}</g><ellipse cx="68" cy="122" rx="14" ry="12" fill="#ffb8a2"/><ellipse cx="132" cy="122" rx="14" ry="12" fill="#ffab94"/>`;
  s=s.slice(0,i)+mouth+s.slice(j);
  if(m)s=s.replace(/<ellipse cx="122" cy="97"[^>]*>(<\/ellipse>)?/,'<rect x="111" y="84" width="23" height="25" rx="11" fill="#f9efdc"/><path d="M112 99Q122 90 132 99" fill="none" stroke="#3a1d12" stroke-width="4.5" stroke-linecap="round"/>').replace(/<circle cx="(125|119\.500)"[^>]*>(<\/circle>)?/g,'');
  return sv('0 0 200 250',s)}
function goat(){if(gB||document.hidden)return;put();gB=true;gM=1-gM;const m=gM,rm=PM(),W=innerWidth,H=innerHeight,sz=Math.min(m?290:230,Math.max(140,W*(m?.24:.19)));
  const b=document.createElement('div');b.className='tt-de';b.setAttribute('aria-hidden','true');b.style.width=sz+'px';b.innerHTML=deSVG(m)+`<div class="tt-say">${SAY[m][Math.random()*3|0]}</div>`;document.body.appendChild(b);const g=b.querySelector('svg');g.style.transformOrigin='50% 95%';
  b.animate([{transform:'translateY(110%)'},{transform:'translateY(4%)'}],{duration:rm?1:320,easing:'cubic-bezier(.3,1.5,.6,1)',fill:'forwards'});
  setTimeout(()=>b.querySelector('.tt-say').classList.add('on'),260);
  const spit=(n,t0)=>{for(let i=0;i<n;i++)setTimeout(()=>{const r=b.getBoundingClientRect(),sx=r.left+r.width*.5,sy=r.top+r.height*.57,tx=W*(.16+Math.random()*.56),ty=H*(.16+Math.random()*.5),z=Math.min(W,H)*(.3+Math.random()*.14),e=document.createElement('div');
      e.className='tt-an';e.style.cssText='width:80px;height:80px;margin:-40px 0 0 -40px';e.innerHTML=ic('co');document.body.appendChild(e);const a=e.animate([{transform:`translate(${sx}px,${sy}px) scale(.3)`},{transform:`translate(${(sx+tx)/2}px,${Math.min(sy,ty)-H*.12}px) scale(1.1) rotate(-240deg)`,offset:.5},{transform:`translate(${tx}px,${ty}px) scale(1.7) rotate(-460deg)`}],{duration:rm?1:430,fill:'forwards'});
      setTimeout(()=>{e.remove();S.bep();const p=document.createElement('div');p.className='tt-an';p.style.cssText=`width:${z}px;height:${z}px;margin:${-z/2}px 0 0 ${-z/2}px;z-index:2147483240`;p.innerHTML=ic('cobep');document.body.appendChild(p);const q=Math.random()*360;
        p.animate([{transform:`translate(${tx}px,${ty}px) rotate(${q}deg) scale(.3)`,opacity:1},{transform:`translate(${tx}px,${ty}px) rotate(${q}deg) scale(1.08)`,opacity:1,offset:.08},{transform:`translate(${tx}px,${ty}px) rotate(${q}deg) scale(1)`,opacity:1,offset:.55},{transform:`translate(${tx}px,${ty+H*.16}px) rotate(${q+8}deg) scale(1)`,opacity:0}],{duration:1500,fill:'forwards'}).onfinish=()=>p.remove();setTimeout(()=>p.remove(),1700)},rm?10:430)},t0+i*150)};
  if(m){if(!rm){g.animate([{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'}],{duration:210,iterations:8,direction:'alternate',delay:300,easing:'ease-in-out'});b.querySelector('.luoi').animate([{transform:'scaleY(.35)'},{transform:'scaleY(1.25)'}],{duration:170,iterations:10,direction:'alternate',delay:250})}setTimeout(S.leu,420)}
  else{if(!rm)g.animate([{transform:'none'},{transform:'scale(1.06,.9) rotate(5deg)',offset:.5},{transform:'scale(.97,1.05) rotate(-9deg)',offset:.7},{transform:'none'}],{duration:620,delay:260});setTimeout(S.phut,620);spit(W<600?2:3,600)}
  setTimeout(()=>{b.animate([{transform:'translateY(4%)'},{transform:'translateY(115%)'}],{duration:rm?1:300,easing:'ease-in',fill:'forwards'});setTimeout(()=>{b.remove();gB=false},rm?10:320)},m?2000:2100)}

/* ---------- âm thanh Tết: đàn tranh, đàn t’rưng, trống, chũm choẹ, pháo, tiếng dê ---------- */
let AC=null,OUT=null;const BUF={};
const ac=()=>{try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();OUT=AC.createDynamicsCompressor();OUT.connect(AC.destination)}if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
const play=(b,t,v,rate=1)=>{const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(OUT);s.start(c.currentTime+t);return s};
const mk=(k,d,f)=>BUF[k]||(BUF[k]=(()=>{const sr=AC.sampleRate,n=sr*d|0,b=AC.createBuffer(1,n,sr);f(b.getChannelData(0),n,sr);return b})());
/* dây gảy kiểu đàn tranh */
const tranh=(f,t,v=.3)=>play(mk('t'+f,1.1,(a,n,sr)=>{const p=Math.round(sr/f),r=[];for(let i=0;i<p;i++)r.push(Math.random()*2-1);let m=0;for(let i=0;i<n;i++){const j=i%p,x=r[j];r[j]=.4975*(x+r[(j+1)%p]);a[i]=x*Math.min(1,(n-i)/2000);m=Math.max(m,Math.abs(a[i]))}for(let i=0;i<n;i++)a[i]*=.8/m}),t,v);
/* thanh tre t’rưng */
const trung=(f,t,v=.3)=>play(mk('r'+f,.35,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.sin(6.283*f*x)*Math.exp(-x*13)+.35*Math.sin(6.283*f*2.94*x)*Math.exp(-x*34)+.2*(Math.random()*2-1)*Math.exp(-x*260))*.7}}),t,v);
const trong=(t,v=.7,hi)=>play(mk('d'+(hi?1:0),.5,(a,n,sr)=>{let ph=0;for(let i=0;i<n;i++){const x=i/sr,f=(hi?150:82)+(hi?90:95)*Math.exp(-x*28);ph+=6.283*f/sr;a[i]=Math.sin(ph)*Math.exp(-x*(hi?13:8))+.3*(Math.random()*2-1)*Math.exp(-x*120)}}),t,v);
const choe=(t,v=.16,d=.6)=>play(mk('c'+d,d,(a,n,sr)=>{let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1,x=i/sr;a[i]=((w-l)*.6+.25*Math.sin(6.283*5230*x)*Math.sin(6.283*3170*x))*Math.exp(-x*(4/d));l=w}}),t,v);
const cac=(t,v=.35)=>play(mk('k',.09,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.sin(6.283*1180*x)+.5*Math.sin(6.283*2350*x))*Math.exp(-x*75)*.7}}),t,v);
const keng=(t,v=.16)=>play(mk('x',.45,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.sin(6.283*2637*x)+.7*Math.sin(6.283*4186*x)+.4*Math.sin(6.283*6340*x))*Math.exp(-x*11)*.45}}),t,v,.9+Math.random()*.35);
const phao=(t,v=.4)=>play(mk('p',.12,(a,n,sr)=>{for(let i=0;i<n;i++){const x=i/sr;a[i]=(Math.random()*2-1)*Math.exp(-x*52)}}),t,v,.6+Math.random()*.9);
/* dê kêu be be: giọng răng cưa qua 2 cộng hưởng, rung 9 lần/giây */
const be=(t,d=.75,f=390,v=.5)=>play(mk('b'+f+d,d,(a,n,sr)=>{let ph=0,y1=0,y2=0,z1=0,z2=0;const F=(f0,q)=>{const w=6.283*f0/sr,r=Math.exp(-w/(2*q));return[2*r*Math.cos(w),-r*r,(1-r)]},A=F(820,5),B=F(1750,7);let m=0;for(let i=0;i<n;i++){const x=i/sr,u=x/d,tr=Math.sin(6.283*9.5*x);ph+=(f*(1.06-.2*u)*(1+.035*tr))/sr;const s=(ph%1)*2-1+.15*(Math.random()*2-1);const p=A[2]*s+A[0]*y1+A[1]*y2;y2=y1;y1=p;const q=B[2]*s+B[0]*z1+B[1]*z2;z2=z1;z1=q;a[i]=(p+.8*q)*(.55+.45*tr)*Math.min(1,x*25)*Math.min(1,(d-x)*9);m=Math.max(m,Math.abs(a[i]))}for(let i=0;i<n;i++)a[i]*=.8/m}),t,v);
const xi=(k,t,d,v,lp)=>play(mk(k,d,(a,n)=>{let l=0;for(let i=0;i<n;i++){l+=lp*((Math.random()*2-1)-l);a[i]=l*Math.pow(1-i/n,2.2)*1.6}}),t,v);
/* thang ngũ cung Đô Rê Fa Sol La */
const P5=[523,587,698,784,880,1047,1175,1397,1568,1760];
const LICK=[[3,4,5,7],[0,3,5,8],[5,4,5,7,8],[2,4,5,7]];let lk=0;
const run=f=>(...a)=>{if(!ac())return;try{f(...a)}catch(e){}};
const S={
 tap:run(()=>trung(P5[3+(Math.random()*4|0)],0,.2)),
 pick:run(()=>{[0,2,3,5,7].forEach((i,k)=>trung(P5[i],k*.065,.26));cac(.36,.2)}),
 ok:run(()=>{const l=LICK[lk++%4];l.forEach((i,k)=>tranh(P5[i],k*.085,.34));trong(0,.4,1);const e=l.length*.085;for(let i=0;i<6;i++)keng(e+i*.07+Math.random()*.03,.1)}),
 win:run(()=>{[[0,1],[.18,1],[.36,0],[.54,1],[.63,1],[.72,0],[.95,0]].forEach(([t,h])=>trong(t,h?.45:.65,h));[.36,.72,.95].forEach(t=>choe(t,.13));[3,4,5,4,5,7,8,9].forEach((i,k)=>tranh(P5[i],k*.13,.34));for(let i=0;i<9;i++)keng(1.05+i*.06,.09)}),
 no:run(()=>{be(.05,.75,390,.42);trung(392,0,.2);trung(330,.14,.2)}),
 end:run(()=>{for(let i=0;i<30;i++)phao(i*.055+Math.random()*.04,.16+Math.random()*.2);[1.7,1.95,2.2,2.32,2.45].forEach((t,i)=>trong(t,.6,i%2));choe(1.7,.16,1.2);choe(2.45,.16,1.2);[5,4,5,7,8,7,8,9].forEach((i,k)=>tranh(P5[i],1.75+k*.17,.34))}),
 warn:run(()=>[0,.16,.32,.6,.76,.92].forEach(t=>{cac(t,.4);trong(t,.3,1)})),
 phut:run(()=>{xi('ph',0,.28,.5,.35);trong(0,.25,1)}),bep:run(()=>{xi('bp',0,.22,.42,.12);trong(0,.2,1)}),leu:run(()=>{be(.45,.3,470,.26);be(.85,.45,440,.28)}),
 ctx:()=>AC};

/* ---------- hoa mai rơi nhẹ, né theo chuột ---------- */
const MAI=[];function rain(cv,o){const cx=cv.getContext('2d');let W=0,H=0,F=[],n=o.n,mx=-999,my=-999,run=false;
  const D=Math.min(2,devicePixelRatio||1),sp=[0,1].map(k=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);const pe=()=>{g.beginPath();g.moveTo(0,-2);g.bezierCurveTo(-15,-8,-15,-28,-1,-27);g.bezierCurveTo(15,-28,15,-8,0,-2);g.fill();g.stroke()};g.fillStyle='#ffcb16';g.strokeStyle='#e39a00';g.lineWidth=1.5;
    if(k){for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566);pe();g.restore()}g.fillStyle='#c4410c';for(let i=0;i<8;i++){g.beginPath();g.arc(Math.cos(i*.785)*8,Math.sin(i*.785)*8,1.8,0,7);g.fill()}}else{g.translate(0,16);g.scale(1.1,1.1);pe()}return c});
  const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)};
  const mk=y=>({k:Math.random()<.35?1:0,x:Math.random()*W,y:y===undefined?Math.random()*H:y,s:13+Math.random()*13,vy:.45+Math.random()*.75,vx:0,ph:Math.random()*6.3,r:Math.random()*6.3,w:(Math.random()-.5)*.03});
  const fill=()=>{const m=Math.round(n*(W<600?.6:1));while(F.length<m)F.push(mk());F.length=m};
  const tick=()=>{if(!run)return;cx.clearRect(0,0,W,H);for(const f of F){f.ph+=.014;const dx=f.x-mx,dy=f.y-my,d=Math.hypot(dx,dy);if(d<110&&d>0){f.vx+=dx/d*(1-d/110)*1.3}f.vx*=.94;f.x+=Math.sin(f.ph)*.5+f.vx;f.y+=f.vy;f.r+=f.w;if(f.y>H+20)Object.assign(f,mk(-20));if(f.x<-20)f.x=W+18;if(f.x>W+20)f.x=-18;
    cx.save();cx.translate(f.x,f.y);cx.rotate(f.r);cx.scale(1,f.k?1:.45+.55*Math.abs(Math.cos(f.ph*1.3)));cx.drawImage(sp[f.k],-f.s/2,-f.s/2,f.s,f.s);cx.restore()}requestAnimationFrame(tick)};
  addEventListener('resize',()=>{size();fill()});addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
  const A={set(k){n=k;fill();const r=n>0;if(r&&!run){run=true;tick()}else if(!r){run=false;cx.clearRect(0,0,W,H)}}};size();A.set(n);MAI.push((x,y,r)=>{if(!run)return null;let g=null,d=r;for(const f of F){const k=Math.hypot(f.x-x,f.y-y);if(k<d){d=k;g=f}}if(!g)return null;const o=[g.x,g.y];Object.assign(g,mk(-20));return o});return A}
/* bấm trúng hoa mai đang rơi: trả vị trí để vườn cho bung ra (tools/vuon/cham.js) */
const chamMai=(x,y,r)=>{for(const f of MAI){const o=f(x,y,r);if(o)return o}return null};

/* cảnh trang chủ + cổng vào bài */
const back=()=>`<defs><linearGradient id="tt-skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd453"/><stop offset=".75" stop-color="#fff1b8"/></linearGradient></defs><rect width="1440" height="860" fill="url(#tt-skA)"/><circle cx="560" cy="330" r="260" fill="#fff8d6" opacity=".55"/><circle cx="560" cy="330" r="170" fill="#fffbe6" opacity=".8"/>${hills(690,'#e6d36a',3,70)}${hills(745,'#a9c24a',8,50)}${hills(800,'#6fa03a',12,34)}<path d="M0 812Q360 780 720 812T1440 806V860H0Z" fill="#4d8431"/>`;
const scene=()=>`<svg class="tt-nen" viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${back()}</svg>`;
const dc={tl:()=>sv('0 0 520 380',canh('mai',21,[[-10,40,.35,150,22,4]],{n:44,s:58,min:27,up:-.02})),tr:()=>sv('0 0 520 420',canh('mai',9,[[530,20,2.7,150,22,4]],{n:46,s:60,min:27,up:-.02})),
 bl:()=>sv('0 0 430 210',U('dua',14,60,150,138)+U('tet',165,34,80,172)+U('tet',226,46,74,160)+U('heo',300,100,130,102)),br:()=>sv('0 0 300 330',U('de',60,70,205,256)+U('lixi',10,205,82,108,'transform="rotate(-12 50 260)"'))};
/* Tết Đinh Mùi: mùng 1 = 6/2/2027 */
const conNgay=()=>{const d=new Date();return Math.round((Date.UTC(2027,1,6)-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)};
/* ngoài mùa Tết (VUON gọi): hoa mai thành hoa táo hồng, chú dê / bánh tét thành hình trong vườn (moi = {de, tet}) */
const GOC={};function doi(tet,moi={}){put();const g=(id,v)=>{const e=document.getElementById(id);if(!e)return;if(GOC[id]===undefined)GOC[id]=e.innerHTML;const h=tet?GOC[id]:v(GOC[id]);if(e.__h!==h){e.innerHTML=h;e.__h=h}};
  const T={'#f59a00':'#ee8fae','#ffcb16':'#fbc4d3','#ffe35a':'#fff4f6','#e39a00':'#e593ab','#f0a400':'#f0a6bb','#c4410c':'#c9507a','#8a2508':'#b23a62'},hong=s=>s.replace(/#[0-9a-f]{6}/g,c=>T[c]||c);
  g('tt-gMai',hong);g('tt-mai',hong);for(const k in moi)g('tt-'+k,()=>moi[k])}
window.TET={doi,ic,U,tree,money,goat,snd:S,rain,chamMai,scene,dc,put,conNgay,N};
})();
