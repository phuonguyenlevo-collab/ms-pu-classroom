/* Forces 1 + 2 · hình vẽ SVG (tự vẽ) + các lab chuyển động (SVG + requestAnimationFrame) */
(function(){
const R=window.RP=window.RP||{};
const D=R.D=R.D||{};
const f1=n=>Math.round(n*10)/10;
const C={push:'#0b7a3e',fric:'#c0281b',drag:'#e07b00',wt:'#6a3fb5',up:'#1f6fc4',vel:'#1f5fae',acc:'#c8913a',ink:'#562400',act:'#c0281b',rea:'#1f6fc4'};
R.FC=C;
/* ---------- drawing helpers ---------- */
const defs=`<defs>
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f3fb"/><stop offset="1" stop-color="#fffbe9"/></linearGradient>
<linearGradient id="gRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d8d8d"/><stop offset="1" stop-color="#5e5e5e"/></linearGradient>
<linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc3e8"/><stop offset="1" stop-color="#2d7fb8"/></linearGradient>
<radialGradient id="gBal" cx=".35" cy=".35"><stop offset="0" stop-color="#ffd0d0"/><stop offset="1" stop-color="#e53b3b"/></radialGradient>
<radialGradient id="gBalG" cx=".35" cy=".35"><stop offset="0" stop-color="#d8ffd6"/><stop offset="1" stop-color="#36b24a"/></radialGradient>
</defs>`;
/* arrow from (x1,y1) to (x2,y2); w = thickness; label optional */
function arrow(x1,y1,x2,y2,c,w,lab,lp){w=w||7;const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return '';const hl=Math.min(w*3.2,L*.6),hw=w*2.1;
 const bx=x2-Math.cos(a)*hl,by=y2-Math.sin(a)*hl;const px=-Math.sin(a),py=Math.cos(a);
 let s=`<path d="M${f1(x1)},${f1(y1)}L${f1(bx)},${f1(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${f1(x2)},${f1(y2)}L${f1(bx+px*hw)},${f1(by+py*hw)}L${f1(bx-px*hw)},${f1(by-py*hw)}Z" fill="${c}"/>`;
 if(lab){const p=lp||[ (x1+x2)/2, (y1+y2)/2-14 ];s+=`<text x="${f1(p[0])}" y="${f1(p[1])}" text-anchor="middle" font-size="17" font-weight="800" fill="${c}" paint-order="stroke" stroke="#fff" stroke-width="4">${lab}</text>`}
 return s}
R.arrow=arrow;
const txt=(x,y,t,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||17}" font-weight="${o.w||800}" fill="${o.c||C.ink}"${o.st?' paint-order="stroke" stroke="#fff" stroke-width="4"':''}>${t}</text>`};
R.txt=txt;
/* side-view car (body centre x, ground y) */
function car(x,gy,col,sc){sc=sc||1;col=col||'#c0281b';const s=v=>f1(v*sc);
 return `<g transform="translate(${f1(x)},${f1(gy)})"><path d="M${s(-70)},${s(-18)}Q${s(-72)},${s(-40)} ${s(-50)},${s(-42)}L${s(-30)},${s(-44)}Q${s(-12)},${s(-68)} ${s(18)},${s(-66)}Q${s(42)},${s(-64)} ${s(52)},${s(-42)}L${s(66)},${s(-38)}Q${s(76)},${s(-34)} ${s(74)},${s(-18)}Z" fill="${col}" stroke="#3a0f05" stroke-width="2"/>
<path d="M${s(-22)},${s(-44)}Q${s(-8)},${s(-62)} ${s(10)},${s(-61)}L${s(10)},${s(-44)}Z M${s(16)},${s(-61)}Q${s(36)},${s(-60)} ${s(44)},${s(-44)}L${s(16)},${s(-44)}Z" fill="#cfe9f7"/>
<circle cx="${s(-42)}" cy="${s(-14)}" r="${s(14)}" fill="#2a2a2a"/><circle cx="${s(-42)}" cy="${s(-14)}" r="${s(6)}" fill="#ccc"/><circle cx="${s(44)}" cy="${s(-14)}" r="${s(14)}" fill="#2a2a2a"/><circle cx="${s(44)}" cy="${s(-14)}" r="${s(6)}" fill="#ccc"/></g>`}
R.car=car;
/* balloon car (bottle body), balloon size b 0..1 at the back (left) */
function bcar(x,gy,b,sc,rot){sc=sc||1;b=b==null?1:b;const s=v=>f1(v*sc);const br=s(8+26*b);
 return `<g transform="translate(${f1(x)},${f1(gy)})"><rect x="${s(-58)}" y="${s(-44)}" width="${s(112)}" height="${s(30)}" rx="${s(14)}" fill="#bfe3f5" stroke="#3b7fa8" stroke-width="2"/><rect x="${s(52)}" y="${s(-36)}" width="${s(10)}" height="${s(14)}" rx="3" fill="#2d6aa0"/>
<path d="M${s(-30)},${s(-44)}V${s(-14)}M${s(30)},${s(-44)}V${s(-14)}" stroke="#3b7fa8" stroke-width="1.5" opacity=".6"/>
<path d="M${s(-50)},${s(-38)}L${s(-64)},${s(-44)}" stroke="#c8913a" stroke-width="${s(4)}" stroke-linecap="round"/>
<ellipse cx="${f1(-64*sc-br*.85)}" cy="${s(-46)}" rx="${br}" ry="${f1(br*.85)}" fill="url(#gBal)" stroke="#b02020" stroke-width="1.5"/>
<circle cx="${s(-36)}" cy="${s(-12)}" r="${s(12)}" fill="#f4b23a" stroke="#8a5a10" stroke-width="2"/><circle cx="${s(36)}" cy="${s(-12)}" r="${s(12)}" fill="#f4b23a" stroke="#8a5a10" stroke-width="2"/>
<path d="M${s(-36)},${s(-12)}H${s(36)}" stroke="#8a5a10" stroke-width="2.5"/></g>`}
R.bcar=bcar;
/* simple person (stick-ish, filled) facing right; pose 'push' arms forward */
function person(x,gy,col,pose,flip,sc){sc=sc||1;col=col||'#044529';const s=v=>f1(v*sc);const fx=flip?-1:1;
 const arms=pose==='push'?`<path d="M0,${s(-78)}L${s(34)},${s(-74)}" stroke="#f2c29b" stroke-width="${s(9)}" stroke-linecap="round"/>`:pose==='pull'?`<path d="M0,${s(-78)}L${s(-30)},${s(-70)}" stroke="#f2c29b" stroke-width="${s(9)}" stroke-linecap="round"/>`:`<path d="M0,${s(-80)}L${s(-14)},${s(-50)}M0,${s(-80)}L${s(14)},${s(-50)}" stroke="#f2c29b" stroke-width="${s(8)}" stroke-linecap="round"/>`;
 const lean=pose==='push'?12:pose==='pull'?-14:0;
 return `<g transform="translate(${f1(x)},${f1(gy)}) scale(${fx},1)"><g transform="rotate(${lean},0,0)"><path d="M0,${s(-46)}L${s(-12)},0M0,${s(-46)}L${s(14)},0" stroke="#2a3b5c" stroke-width="${s(10)}" stroke-linecap="round"/><path d="M0,${s(-92)}V${s(-44)}" stroke="${col}" stroke-width="${s(22)}" stroke-linecap="round"/>${arms}<circle cx="0" cy="${s(-108)}" r="${s(14)}" fill="#f2c29b"/><path d="M${s(-14)},${s(-112)}Q0,${s(-128)} ${s(14)},${s(-112)}Z" fill="#562400"/></g></g>`}
R.person=person;
function box(x,gy,w,h,col,lab){return `<rect x="${f1(x-w/2)}" y="${f1(gy-h)}" width="${w}" height="${h}" rx="6" fill="${col||'#d9a35b'}" stroke="#7a4b14" stroke-width="2"/><path d="M${f1(x-w/2+6)},${f1(gy-h/2)}H${f1(x+w/2-6)}" stroke="#7a4b14" stroke-width="2" opacity=".5"/>${lab?txt(x,gy-h/2+6,lab,{s:16,c:'#562400'}):''}`}
R.box=box;
function boat(x,wy){return `<g transform="translate(${x},${wy})"><path d="M-110,-4L110,-4L80,40L-80,40Z" fill="#8a4b20" stroke="#4d2a10" stroke-width="2"/><path d="M0,-4V-190" stroke="#4d2a10" stroke-width="6"/><path d="M4,-186Q90,-100 70,-12L4,-12Z" fill="#fff" stroke="#b9b9b9" stroke-width="2"/><path d="M-4,-170Q-60,-90 -50,-14L-4,-14Z" fill="#fff6e0" stroke="#b9b9b9" stroke-width="2"/></g>`}
const sea=(y,W)=>`<rect x="0" y="${y}" width="${W}" height="200" fill="url(#gSea)"/><path d="M0,${y}${Array.from({length:Math.ceil(W/40)},(_,i)=>`q10,-6 20,0t20,0`).join('')}" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`;
const ground=(y,W,col)=>`<rect x="0" y="${y}" width="${W}" height="60" fill="${col||'#c9a57a'}"/><path d="M0,${y}H${W}" stroke="#7a4b14" stroke-width="3"/>`;
const stg=(k,s)=>`<g class="stg" data-k="${k}">${s}</g>`;
const SV=(w,h,inner,cls)=>`<svg viewBox="0 0 ${w} ${h}" class="dsvg${cls?' '+cls:''}" font-family="Be Vietnam Pro,sans-serif">${defs}${inner}</svg>`;
R.SV=SV;R.stg=stg;
const reg=(k,w,h,g)=>{D[k]={v:`0 0 ${w} ${h}`,g:defs+g}};

/* ---------- label figures ---------- */
/* car with 4 forces */
reg('carF',800,360,`<rect width="800" height="300" fill="url(#gSky)"/>${ground(290,800,'#9a9a9a')}<path d="M0,318H800" stroke="#fff" stroke-width="4" stroke-dasharray="30 24"/>${car(400,290,'#c0281b',1.5)}
${arrow(520,230,700,230,C.push,10)}${arrow(290,230,140,230,C.drag,10)}${arrow(340,282,220,282,C.fric,8)}${arrow(400,240,400,350,C.wt,9)}`);
/* boat (textbook Q2) */
reg('boatF',800,420,`<rect width="800" height="300" fill="url(#gSky)"/>${sea(290,800)}${boat(400,290)}
${arrow(470,120,640,120,C.push,10)}${arrow(290,300,140,300,C.drag,10)}${arrow(400,330,400,418,C.wt,9)}${arrow(580,370,580,262,C.up,9)}
<path d="M560,60q20,-10 40,0q20,10 40,0M560,82q20,-10 40,0q20,10 40,0" stroke="#7aa9c9" stroke-width="3" fill="none"/>`);
/* skydiver */
reg('skyF',600,420,`<rect width="600" height="420" fill="url(#gSky)"/><path d="M200,120Q300,20 400,120Z" fill="#f4896a" stroke="#c0281b" stroke-width="3"/><path d="M200,120L292,232M400,120L308,232M300,40V226" stroke="#562400" stroke-width="1.5"/>
<g transform="translate(300,300)"><circle cx="0" cy="-60" r="14" fill="#f2c29b"/><path d="M0,-46V0M0,-36L-26,-60M0,-36L26,-60M0,0L-16,34M0,0L16,34" stroke="#044529" stroke-width="10" stroke-linecap="round"/></g>
${arrow(300,346,300,418,C.wt,9)}${arrow(470,190,470,80,C.drag,9)}`);
/* balloon car action/reaction */
reg('n3F',800,300,`<rect width="800" height="300" fill="url(#gSky)"/>${ground(230,800)}${bcar(470,230,.8,1.6)}
${[0,1,2].map(i=>`<circle cx="${250-i*34}" cy="${158+i*6-i*i*3}" r="${9-i*2}" fill="#9fd3ef" opacity=".8"/>`).join('')}
${arrow(300,120,150,120,C.act,10)}${arrow(560,120,720,120,C.rea,10)}`);
/* tug of war */
function tug(sh){sh=sh||0;return `${ground(250,800,'#8fc46b')}<path d="M${150+sh},170H${650+sh}" stroke="#a6782d" stroke-width="7"/><path d="M${400+sh},150V190" stroke="#c0281b" stroke-width="6"/>${person(140+sh,250,'#1f5fae','pull',false)}${person(100+sh,250,'#1f5fae','pull',false)}${person(660+sh,250,'#c0281b','pull',true)}${person(700+sh,250,'#c0281b','pull',true)}`}
R.tug=tug;
reg('tugF',800,300,`<rect width="800" height="300" fill="url(#gSky)"/>${tug(0)}${arrow(380,110,230,110,C.act,10)}${arrow(420,110,570,110,C.rea,10)}`);
/* formula triangles (for labelling) */
function tri(x,y,s,top,l,r,col){col=col||C.red||'#8f0500';return `<g transform="translate(${x},${y})"><path d="M0,${-s}L${s*1.1},${s*.6}L${-s*1.1},${s*.6}Z" fill="#fffbe9" stroke="${col}" stroke-width="5" stroke-linejoin="round"/><path d="M${-s*.62},${-s*.05}H${s*.62}M0,${-s*.05}V${s*.6}" stroke="${col}" stroke-width="4"/>
${txt(0,-s*.25,top,{s:s*.42,c:col})}${txt(-s*.45,s*.42,l,{s:s*.36,c:col})}${txt(s*.45,s*.42,r,{s:s*.36,c:col})}${txt(0,s*.38,'×',{s:s*.3,c:col})}</g>`}
R.tri=tri;

/* ---------- D–T / S–T graph drawing ---------- */
/* g: {w,h,xmax,ymax,xl,yl,segs:[[t0,d0,t1,d1,col]], pts, lab:[[t,d,text]]} */
function dtg(o){const W=o.w||420,H=o.h||300,m={l:56,r:16,t:18,b:46};const X=t=>m.l+t/o.xmax*(W-m.l-m.r),Y=d=>H-m.b-d/o.ymax*(H-m.t-m.b);
 let s=`<rect x="${m.l}" y="${m.t}" width="${W-m.l-m.r}" height="${H-m.t-m.b}" fill="#fff"/>`;
 const xs=o.xs||o.xmax/5,ys=o.ys||o.ymax/5;
 for(let t=0;t<=o.xmax+1e-9;t+=xs)s+=`<path d="M${f1(X(t))},${m.t}V${H-m.b}" stroke="#f0d6ad" stroke-width="1.2"/>`+(o.nonum?'':txt(X(t),H-m.b+20,+t.toFixed(1),{s:14,w:600}));
 for(let d=0;d<=o.ymax+1e-9;d+=ys)s+=`<path d="M${m.l},${f1(Y(d))}H${W-m.r}" stroke="#f0d6ad" stroke-width="1.2"/>`+(o.nonum?'':txt(m.l-8,Y(d)+5,+d.toFixed(1),{s:14,w:600,a:'end'}));
 s+=`<path d="M${m.l},${m.t-6}V${H-m.b}H${W-m.r+6}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
 s+=txt((m.l+W-m.r)/2,H-6,o.xl||'Time (s)',{s:15});s+=`<text transform="translate(16,${(m.t+H-m.b)/2}) rotate(-90)" text-anchor="middle" font-size="15" font-weight="800" fill="${C.ink}">${o.yl||'Distance (m)'}</text>`;
 (o.segs||[]).forEach(g=>{s+=`<path d="M${f1(X(g[0]))},${f1(Y(g[1]))}L${f1(X(g[2]))},${f1(Y(g[3]))}" stroke="${g[4]||C.fric}" stroke-width="5" stroke-linecap="round"/>`});
 if(o.poly)s+=`<path class="dtp" d="${o.poly.map((p,i)=>(i?'L':'M')+f1(X(p[0]))+','+f1(Y(p[1]))).join('')}" fill="none" stroke="${o.pc||C.fric}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
 (o.lab||[]).forEach(l=>{s+=txt(X(l[0]),Y(l[1]),l[2],{s:18,c:l[3]||C.vel,st:1})});
 return {s,X,Y,W,H}}
R.dtg=dtg;
/* a small stand-alone graph as svg string */
R.graph=o=>{const g=dtg(o);return `<svg viewBox="0 0 ${g.W} ${g.H}" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${g.s}</svg>`};
/* label figure: D-T graph with parts A, B, C */
{const g=dtg({w:600,h:340,xmax:10,ymax:50,xs:2,ys:10,segs:[[0,0,4,40,C.fric],[4,40,7,40,C.vel],[7,40,10,0,C.push]],lab:[[2,28,'A'],[5.5,46,'B'],[8.8,22,'C']]});reg('dtF',600,340,g.s)}

/* ---------- labs ---------- */
const LAB=R.LAB={};
const sp=(t,done)=>{if(window.RP_SPEAK)window.RP_SPEAK(t,done)};
const fx=k=>{if(window.RP_SFX)window.RP_SFX(k)};
const btn=(k,l,cls)=>`<button class="btn ${cls||'ghost'}" data-pk="${k}">${l}</button>`;
const loop=(el,f)=>{let raf=0,last=performance.now(),dead=false;const tick=now=>{if(dead)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!document.body.contains(el)){dead=true;return}f(dt);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return ()=>{dead=true;cancelAnimationFrame(raf)}};

/* 1. formula triangle: speed (d, s, t) or force (F, m, a) */
function triLab(kind){const S=kind==='s'?{top:'d',l:'s',r:'t',name:{d:'distance',s:'speed',t:'time'},u:{d:'m',s:'m/s',t:'s'},f:{d:'d = s × t',s:'s = d ÷ t',t:'t = d ÷ s'},calc:{d:(s,t)=>s*t,s:(d,t)=>d/t,t:(d,s)=>d/s},say:{d:'Cover d. Distance equals speed times time.',s:'Cover s. Speed equals distance divided by time.',t:'Cover t. Time equals distance divided by speed.'}}
 :{top:'F',l:'m',r:'a',name:{F:'force',m:'mass',a:'acceleration'},u:{F:'N',m:'kg',a:'m/s²'},f:{F:'F = m × a',m:'m = F ÷ a',a:'a = F ÷ m'},calc:{F:(m,a)=>m*a,m:(F,a)=>F/a,a:(F,m)=>F/m},say:{F:'Cover F. Force equals mass times acceleration.',m:'Cover m. Mass equals force divided by acceleration.',a:'Cover a. Acceleration equals force divided by mass.'}};
 return {S,html:()=>`<div class="trilab"><div class="tri-svg"></div><div class="tri-side"><p class="hint" style="text-align:left">👆 Bấm vào một chữ trên tam giác để <b>che</b> nó lại – phần còn lại cho ta công thức.</p><div class="tri-f"></div><div class="tri-calc"></div></div></div>`,
 mount(el){let cov=null;const keys=[S.top,S.l,S.r];
  const draw=()=>{const col='#8f0500';const pos={[S.top]:[200,95],[S.l]:[125,215],[S.r]:[275,215]};
   el.querySelector('.tri-svg').innerHTML=`<svg viewBox="0 0 400 290" class="dsvg" font-family="Be Vietnam Pro,sans-serif"><path d="M200,20L360,270L40,270Z" fill="#fffbe9" stroke="${col}" stroke-width="7" stroke-linejoin="round"/><path d="M104,150H296M200,150V270" stroke="${col}" stroke-width="6"/>${txt(200,222,'×',{s:44,c:col})}
   ${keys.map(k=>{const [x,y]=pos[k];return `<g data-tk="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y-18}" r="46" fill="${cov===k?'#c8913a':'transparent'}"/>${cov===k?txt(x,y-4,'✋',{s:46}):txt(x,y,k,{s:64,c:col})}</g>`}).join('')}</svg>`;
   const f=el.querySelector('.tri-f'),c=el.querySelector('.tri-calc');
   if(!cov){f.innerHTML=keys.map(k=>`<div class="li"><b>${k}</b> = ${S.name[k]} (${S.u[k]})</div>`).join('');c.innerHTML='';return}
   const o=keys.filter(k=>k!==cov);f.innerHTML=`<div class="li big">${S.f[cov]}</div><p class="vn">${o[0]} và ${o[1]} ${cov===S.top?'cạnh nhau → nhân':'một trên một dưới → chia'}</p>`;
   c.innerHTML=`<div class="row"><label>${o[0]} = <input class="inp lnum" data-tv="0" inputmode="decimal"> ${S.u[o[0]]}</label><label>${o[1]} = <input class="inp lnum" data-tv="1" inputmode="decimal"> ${S.u[o[1]]}</label></div><div class="li tri-out">${cov} = ?</div>`};
  el.addEventListener('click',e=>{const g=e.target.closest('[data-tk]');if(!g)return;cov=cov===g.dataset.tk?null:g.dataset.tk;fx('pick');draw();if(cov)sp(S.say[cov])});
  el.addEventListener('input',()=>{if(!cov)return;const o=keys.filter(k=>k!==cov);const v=[...el.querySelectorAll('[data-tv]')].map(i=>parseFloat(String(i.value).replace(',','.')));const out=el.querySelector('.tri-out');
   if(v.some(isNaN)){out.textContent=cov+' = ?';return}const r=S.calc[cov](...v);out.innerHTML=`${cov} = ${S.f[cov].split('=')[1].replace(o[0],v[0]).replace(o[1],v[1])} = <b>${isFinite(r)?+r.toFixed(2):'?'} ${S.u[cov]}</b>`});
  draw();return ()=>{}}}}
LAB.triS=triLab('s');LAB.triF=triLab('F');

/* 2. distance-time + speed-time graph lab */
LAB.dt={html:()=>`<div class="dtlab"><div class="dt-road"></div><div class="row" style="justify-content:center">${btn('fast','🚀 Đi nhanh 10 m/s')}${btn('slow','🐢 Đi chậm 4 m/s')}${btn('acc','⏩ Tăng tốc')}${btn('stop','🛑 Đứng yên')}${btn('back','↩️ Quay về 8 m/s')}${btn('reset','↺ Làm lại','red')}</div>
 <div class="two"><div class="dt-g1"></div><div class="dt-g2"></div></div><p class="li dt-info">Bấm một nút: xe chạy 2 giây và đồ thị tự vẽ theo. Tối đa 10 giây.</p></div>`,
 mount(el){let T=0,Dd=0,V=0,seg=null,P=[[0,0]],SP=[[0,0]];const SEG={fast:[10,10],slow:[4,4],acc:[0,10],stop:[0,0],back:[-8,-8]};
  const SAY={fast:'The car moves away quickly at a constant speed. The line is steep.',slow:'The car moves away slowly. The line is less steep.',acc:'The car speeds up. The distance-time line curves upwards and the speed-time line goes up.',stop:'The car is at rest. The line is flat.',back:'The car comes back towards the start. The line goes down.'};
  const draw=()=>{const W=760;const x=40+Dd/100*(W-120);
   el.querySelector('.dt-road').innerHTML=`<svg viewBox="0 0 ${W} 150" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${defs}<rect width="${W}" height="150" fill="url(#gSky)"/><rect x="0" y="100" width="${W}" height="50" fill="url(#gRoad)"/><path d="M0,125H${W}" stroke="#fff" stroke-width="3" stroke-dasharray="22 16"/>
   ${Array.from({length:11},(_,i)=>`<path d="M${40+i*10/100*(W-120)},100v-8" stroke="#562400" stroke-width="2"/>${txt(40+i*10/100*(W-120),86,i*10,{s:13,w:600})}`).join('')}<path d="M40,100V40" stroke="#562400" stroke-width="3"/><path d="M40,40h26l-6,8 6,8h-26Z" fill="#c8913a"/>${txt(40,30,'start',{s:13})}
   ${car(x,118,'#1f5fae',.7)}${V?arrow(x+(V>0?40:-40),58,x+(V>0?40:-40)+V*5.5,58,C.vel,6,'v = '+Math.abs(V).toFixed(1)+' m/s'):''}${txt(W-10,140,'d = '+Dd.toFixed(1)+' m',{s:15,a:'end',c:'#fff'})}</svg>`;
   const g1=dtg({w:400,h:290,xmax:10,ymax:100,xs:2,ys:20,poly:P,pc:C.fric});const g2=dtg({w:400,h:290,xmax:10,ymax:12,xs:2,ys:2,yl:'Speed (m/s)',poly:SP,pc:C.vel});
   el.querySelector('.dt-g1').innerHTML=`<b class="vn">Distance–time graph</b><svg viewBox="0 0 400 290" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${g1.s}<circle cx="${f1(g1.X(T))}" cy="${f1(g1.Y(Dd))}" r="7" fill="${C.fric}"/></svg>`;
   el.querySelector('.dt-g2').innerHTML=`<b class="vn">Speed–time graph</b><svg viewBox="0 0 400 290" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${g2.s}<circle cx="${f1(g2.X(T))}" cy="${f1(g2.Y(Math.abs(V)))}" r="7" fill="${C.vel}"/></svg>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;const k=b.dataset.pk;
   if(k==='reset'){T=0;Dd=0;V=0;seg=null;P=[[0,0]];SP=[[0,0]];draw();fx('tap');return}if(seg)return;if(T>=10){el.querySelector('.dt-info').textContent='Hết 10 giây rồi – bấm ↺ Làm lại nha!';return}
   if(k==='back'&&Dd<=0){el.querySelector('.dt-info').textContent='Xe đang ở vạch xuất phát, không quay về được nữa.';return}
   seg={k,t0:T,v0:SEG[k][0],v1:SEG[k][1]};fx('pick');el.querySelector('.dt-info').textContent=SAY[k];sp(SAY[k])});
  draw();return loop(el,dt=>{if(!seg)return;const u=Math.min(1,(T+dt-seg.t0)/2);V=seg.v0+(seg.v1-seg.v0)*u;if(seg.k==='acc')V=10*u;T+=dt;Dd=Math.max(0,Math.min(100,Dd+V*dt));
   if(Dd<=0&&V<0)V=0;if(Dd>=100&&V>0)V=0;P.push([T,Dd]);SP.push([T,Math.abs(V)]);if(T-seg.t0>=2||T>=10){seg=null;if(T>=10)T=10;if(SEG.acc&&V)V=Math.abs(V)>0?V:0}draw()})}};

/* 3. distance vs displacement: runner on a baseball diamond */
LAB.disp={html:()=>`<div class="labg"><div class="ds-svg"></div><div class="labinfo">${btn('go','🏃 Chạy tới base tiếp theo','')}${btn('reset','↺ Về home','red')}<div class="li">Quãng đường (distance) = <b class="ds-d">0 ft</b></div><div class="li">Độ dời (displacement) = <b class="ds-s">0 ft</b></div><p class="hint ds-h" style="text-align:left">Mỗi cạnh dài 90 ft. Đường đỏ = quãng đường đã chạy. Mũi tên xanh = độ dời (từ home thẳng tới chỗ đang đứng).</p></div></div>`,
 mount(el){const B=[[200,330],[330,200],[200,70],[70,200]];let at=0,pos=[...B[0]],run=null,dist=0,path=[[...B[0]]];
  const CAP=['','At first base: distance 90 feet, displacement 90 feet.','At second base: distance 180 feet, but displacement is only 127 feet.','At third base: distance 270 feet, displacement 90 feet.','Back home: distance 360 feet, displacement 0 feet!'];
  const DS=[0,90,127,90,0];
  const draw=()=>{const disp=Math.hypot(pos[0]-B[0][0],pos[1]-B[0][1])/130*90;
   el.querySelector('.ds-svg').innerHTML=`<svg viewBox="0 0 400 400" class="dsvg" font-family="Be Vietnam Pro,sans-serif"><rect width="400" height="400" rx="20" fill="#8fc46b"/><path d="M200,330L330,200L200,70L70,200Z" fill="#d9b382" stroke="#fff" stroke-width="5"/>
   ${B.map((b,i)=>`<rect x="${b[0]-11}" y="${b[1]-11}" width="22" height="22" fill="#fff" transform="rotate(45,${b[0]},${b[1]})"/>${txt(b[0]+(i===1?44:i===3?-44:0),b[1]+(i===0?40:i===2?-22:6),['Home','1st','2nd','3rd'][i],{s:15,c:'#fff',st:0})}`).join('')}
   ${txt(282,282,'90 ft',{s:14,c:'#562400'})}${txt(282,128,'90 ft',{s:14,c:'#562400'})}${txt(118,128,'90 ft',{s:14,c:'#562400'})}${txt(118,282,'90 ft',{s:14,c:'#562400'})}
   <path d="${path.concat([pos]).map((p,i)=>(i?'L':'M')+f1(p[0])+','+f1(p[1])).join('')}" fill="none" stroke="${C.fric}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
   ${disp>3?arrow(200,330,pos[0],pos[1],C.vel,6):''}<circle cx="${f1(pos[0])}" cy="${f1(pos[1])}" r="12" fill="#044529" stroke="#fff" stroke-width="3"/></svg>`;
   el.querySelector('.ds-d').textContent=Math.round(dist)+' ft';el.querySelector('.ds-s').textContent=(run?Math.round(disp):DS[at])+' ft'};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;if(b.dataset.pk==='reset'){at=0;pos=[...B[0]];dist=0;path=[[...B[0]]];run=null;draw();fx('tap');return}
   if(run)return;if(at===4){at=0;pos=[...B[0]];dist=0;path=[[...B[0]]]}run={from:B[at%4],to:B[(at+1)%4],u:0};fx('pick')});
  draw();return loop(el,dt=>{if(!run)return;run.u=Math.min(1,run.u+dt/1.4);pos=[run.from[0]+(run.to[0]-run.from[0])*run.u,run.from[1]+(run.to[1]-run.from[1])*run.u];dist=at*90+run.u*90;
   if(run.u>=1){at++;path.push([...run.to]);run=null;draw();el.querySelector('.ds-h').textContent=['','Ở base 1: quãng đường 90 ft, độ dời 90 ft (bằng nhau vì đi thẳng).','Ở base 2: quãng đường 180 ft nhưng độ dời chỉ 127 ft (đường chéo).','Ở base 3: quãng đường 270 ft, độ dời 90 ft.','Về home: quãng đường 360 ft, độ dời = 0 ft vì quay về đúng chỗ xuất phát!'][at];sp(CAP[at]);return}draw()})}};

/* 4. velocity & acceleration: top-down car (speed + direction) */
LAB.acc={html:()=>`<div class="labg"><div class="ac-svg"></div><div class="labinfo"><div class="row">${btn('up','⏩ Tăng tốc')}${btn('keep','➡️ Giữ tốc độ')}${btn('down','⏪ Giảm tốc')}${btn('turn','↪️ Rẽ (đổi hướng)')}</div>
 <div class="li">Speed = <b class="ac-s">0 m/s</b></div><div class="li">Direction = <b class="ac-d">East →</b></div><div class="li">Velocity = <b class="ac-v">0 m/s East</b></div><div class="li big ac-a">Acceleration: 0</div>
 <p class="hint" style="text-align:left">Mũi tên <b style="color:${C.vel}">xanh dương</b> = vận tốc (dài = nhanh). Mũi tên <b style="color:${C.acc}">vàng</b> = gia tốc (tăng tốc: cùng chiều, giảm tốc: ngược chiều, rẽ: chỉ vào phía trong khúc cua).</p></div></div>`,
 mount(el){let x=80,y=210,h=0,v=6,mode='keep',turnLeft=0;const DIR=['East →','South-East ↘','South ↓','South-West ↙','West ←','North-West ↖','North ↑','North-East ↗'];
  const SAY={up:'Speeding up: positive acceleration.',keep:'Constant speed in a straight line: zero acceleration.',down:'Slowing down: negative acceleration.',turn:'Turning: the speed is the same, but the direction changes, so the velocity changes. This is also acceleration!'};
  const draw=()=>{const a=h*Math.PI/180,cx=Math.cos(a),cy=Math.sin(a);let ac='';
   if(mode==='up'&&v<14)ac=arrow(x+cx*30,y+cy*30-26,x+cx*90,y+cy*90-26,C.acc,6);if(mode==='down'&&v>0)ac=arrow(x-cx*30,y-cy*30-26,x-cx*90,y-cy*90-26,C.acc,6);
   if(mode==='turn'&&turnLeft>0)ac=arrow(x,y,x-sy(a)*60,y+cx*60,C.acc,6);
   el.querySelector('.ac-svg').innerHTML=`<svg viewBox="0 0 440 420" class="dsvg" font-family="Be Vietnam Pro,sans-serif"><rect width="440" height="420" rx="18" fill="#9fcf7c"/>${Array.from({length:6},(_,i)=>`<path d="M${i*80+20},0V420M0,${i*80+20}H440" stroke="#8cbf68" stroke-width="2"/>`).join('')}
   <g transform="translate(395,48)"><circle r="30" fill="#fffbe9" stroke="#562400" stroke-width="2"/>${txt(0,-14,'N',{s:13})}${txt(0,24,'S',{s:13})}${txt(18,5,'E',{s:13})}${txt(-18,5,'W',{s:13})}</g>
   <g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(h)})"><rect x="-26" y="-14" width="52" height="28" rx="8" fill="#c0281b" stroke="#3a0f05" stroke-width="2"/><rect x="2" y="-11" width="14" height="22" rx="3" fill="#cfe9f7"/><rect x="-22" y="-18" width="12" height="6" fill="#222"/><rect x="10" y="-18" width="12" height="6" fill="#222"/><rect x="-22" y="12" width="12" height="6" fill="#222"/><rect x="10" y="12" width="12" height="6" fill="#222"/></g>
   ${v>.05?arrow(x+cx*30,y+cy*30,x+cx*(30+v*7),y+cy*(30+v*7),C.vel,7):''}${ac}</svg>`;
   const di=DIR[Math.round(((h%360)+360)%360/45)%8];el.querySelector('.ac-s').textContent=v.toFixed(1)+' m/s';el.querySelector('.ac-d').textContent=di;el.querySelector('.ac-v').textContent=v.toFixed(1)+' m/s '+di.split(' ')[0];
   el.querySelector('.ac-a').innerHTML=mode==='up'&&v<14?'Acceleration: <b style="color:#0b7a3e">positive (+)</b> – speeding up':mode==='down'&&v>0?'Acceleration: <b style="color:#c0281b">negative (−)</b> – slowing down':mode==='turn'&&turnLeft>0?'Acceleration: <b style="color:#c8913a">changing direction</b>':'Acceleration: <b>zero (0)</b> – '+(v>0?'constant velocity':'at rest')};
  const sy=Math.sin;
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;mode=b.dataset.pk;if(mode==='turn'){if(v<1)v=5;turnLeft=90}fx('pick');sp(SAY[mode])});
  draw();return loop(el,dt=>{if(mode==='up')v=Math.min(14,v+dt*3);if(mode==='down')v=Math.max(0,v-dt*3);if(mode==='turn'&&turnLeft>0){const d=Math.min(turnLeft,dt*60);h+=d;turnLeft-=d}
   const a=h*Math.PI/180;x+=Math.cos(a)*v*dt*14;y+=Math.sin(a)*v*dt*14;if(x>460)x=-20;if(x<-20)x=460;if(y>440)y=-20;if(y<-20)y=440;draw()})}};

/* 5. friction: push a box on ice / wood / carpet */
LAB.fric={html:()=>`<div class="fclab"><div class="fc-svg"></div><div class="row" style="justify-content:center"><b>Mặt sàn:</b>${btn('ice','🧊 Băng')}${btn('wood','🪵 Gỗ')}${btn('carpet','🟫 Thảm')}</div>
 <div class="row" style="justify-content:center"><b>Lực đẩy (applied force):</b><input type="range" class="w3rng fc-r" min="0" max="120" step="5" value="40" style="max-width:22em"><b class="fc-F">40 N</b></div><p class="li fc-info"></p></div>`,
 mount(el){const MU={ice:.05,wood:.3,carpet:.6};const NM={ice:'ice',wood:'wood',carpet:'carpet'};let surf='wood',F=40,x=150,v=0;const m=10;
  const draw=(fr,net)=>{const W=800,col={ice:'#cdeefc',wood:'#c9a57a',carpet:'#9c5a4a'}[surf];
   el.querySelector('.fc-svg').innerHTML=`<svg viewBox="0 0 ${W} 280" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${defs}<rect width="${W}" height="280" fill="url(#gSky)"/><rect x="0" y="220" width="${W}" height="60" fill="${col}"/>${surf==='carpet'?`<path d="M0,224H${W}" stroke="#7a3a2c" stroke-width="6" stroke-dasharray="3 5"/>`:''}
   ${person(x-80,220,'#044529',F>0?'push':'stand')}${box(x,220,90,80,'#d9a35b','10 kg')}${F>0?arrow(x-120,160,x-120-0+F*1.3+10,160,C.push,9,'push '+F+' N'):''}${fr>0?arrow(x+40,212,x+40-fr*1.3-10,212,C.fric,8,'friction '+Math.round(fr)+' N',[x+40-fr*.65,250]):''}${v>.05?arrow(x+60,100,x+60+v*16,100,C.vel,6,'v'):''}</svg>`;
   el.querySelector('.fc-F').textContent=F+' N';
   const fmax=MU[surf]*m*10;el.querySelector('.fc-info').innerHTML=v<.01&&F<=fmax?`Lực đẩy ${F} N ≤ ma sát tối đa ${Math.round(fmax)} N → <b>thùng đứng yên</b> (ma sát cân bằng lực đẩy).`:`Net force = ${F} − ${Math.round(fr)} = <b>${Math.round(F-fr)} N</b> → ${F-fr>0?'thùng tăng tốc':F-fr<0?'thùng chậm dần':'đi đều'}. Mặt ${surf==='ice'?'băng trơn: ma sát rất nhỏ':surf==='wood'?'gỗ: ma sát vừa':'thảm nhám: ma sát lớn'}.`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;surf=b.dataset.pk;fx('pick');sp({ice:'Ice is smooth. Friction is very small.',wood:'Wood: medium friction.',carpet:'Carpet is rough. Friction is large, so it is harder to push.'}[surf])});
  el.addEventListener('input',e=>{if(e.target.classList.contains('fc-r'))F=+e.target.value});
  return loop(el,dt=>{const fmax=MU[surf]*m*10;let fr;if(v<.01&&F<=fmax){fr=F;v=0}else{fr=fmax;v=Math.max(0,v+(F-fr)/m*dt)}x+=v*dt*30;if(x>860)x=-60;draw(fr,F-fr)})}};

/* 6. drag: three objects falling (stone, ball of paper, parachute) */
LAB.drag={html:()=>`<div class="fclab"><div class="dg-svg"></div><div class="row" style="justify-content:center">${btn('go','▶ Thả rơi','')}${btn('reset','↺ Làm lại','red')}</div><p class="li dg-info">Ba vật cùng khối lượng, khác <b>hình dạng và kích thước</b>. Mũi tên tím = trọng lực (weight), mũi tên cam = lực cản không khí (air resistance / drag).</p></div>`,
 mount(el){const O=[{n:'stone',k:.004,c:'#7d7d7d'},{n:'paper ball',k:.03,c:'#e6e6e6'},{n:'parachute',k:.35,c:'#f4896a'}];let run=false,said=false;O.forEach(o=>{o.y=40;o.v=0});
  const draw=()=>{const W=780,H=420;let s=`<rect width="${W}" height="${H}" fill="url(#gSky)"/><rect x="0" y="${H-30}" width="${W}" height="30" fill="#8fc46b"/>`;
   O.forEach((o,i)=>{const x=130+i*260,y=40+o.y;const dr=o.k*o.v*o.v;const wt=10;
    s+=txt(x,24,o.n,{s:17});
    if(i===0)s+=`<circle cx="${x}" cy="${y}" r="16" fill="${o.c}" stroke="#444" stroke-width="2"/>`;else if(i===1)s+=`<circle cx="${x}" cy="${y}" r="26" fill="${o.c}" stroke="#999" stroke-width="2"/><path d="M${x-14},${y-8}l10,6 8,-10 6,12" stroke="#999" fill="none"/>`;
    else s+=`<path d="M${x-70},${y-36}Q${x},${y-110} ${x+70},${y-36}Z" fill="${o.c}" stroke="#c0281b" stroke-width="2"/><path d="M${x-70},${y-36}L${x},${y}M${x+70},${y-36}L${x},${y}" stroke="#562400"/><circle cx="${x}" cy="${y+6}" r="10" fill="#044529"/>`;
    s+=arrow(x+40,y,x+40,y+wt*5,C.wt,6)+(dr>.3?arrow(x-40,y,x-40,y-Math.min(dr,wt)*5,C.drag,6):'')+txt(x,H-40,'v = '+o.v.toFixed(1)+' m/s',{s:15,c:'#562400',st:1})});
   el.querySelector('.dg-svg').innerHTML=`<svg viewBox="0 0 780 420" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${defs}${s}</svg>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;if(b.dataset.pk==='reset'){run=false;said=false;O.forEach(o=>{o.y=40;o.v=0});draw();return}O.forEach(o=>{o.y=40;o.v=0});run=true;said=false;fx('pick')});
  draw();return loop(el,dt=>{if(!run)return;let all=true;O.forEach(o=>{if(o.y>=330){o.y=330;return}all=false;const a=10-o.k*o.v*o.v;o.v=Math.max(0,o.v+a*dt*.9);o.y=Math.min(330,o.y+o.v*dt*9)});
   const p=O[2];if(!said&&p.k*p.v*p.v>9.4){said=true;el.querySelector('.dg-info').innerHTML='Parachute: lực cản không khí đã <b>bằng</b> trọng lực → hết tăng tốc, rơi <b>đều và chậm</b>. Vật to, bề mặt rộng → drag lớn.';sp('The parachute has a large surface, so the drag is large. Drag equals weight, so it falls at a slow, steady speed.')}
   draw();if(all)run=false})}};

/* 7. F = ma: two carts race */
LAB.fma={html:()=>`<div class="fclab"><div class="fm-svg"></div><div class="two">${['A','B'].map(k=>`<div class="li"><b>Xe ${k}</b><br>Lực F: <input type="range" class="w3rng" data-fm="${k}F" min="10" max="60" step="10" value="${k==='A'?20:40}"> <b data-fo="${k}F"></b><br>Khối lượng m: <input type="range" class="w3rng" data-fm="${k}m" min="1" max="6" step="1" value="2"> <b data-fo="${k}m"></b><div class="fm-a" data-fo="${k}a"></div></div>`).join('')}</div>
 <div class="row" style="justify-content:center">${btn('go','🏁 Đua!','')}${btn('reset','↺ Về vạch xuất phát','red')}</div><p class="li fm-info">Đổi lực và khối lượng của 2 xe rồi bấm Đua. a = F ÷ m: lực lớn hơn → tăng tốc nhanh hơn; nặng hơn → tăng tốc chậm hơn.</p></div>`,
 mount(el){const S={A:{F:20,m:2,x:0,v:0},B:{F:40,m:2,x:0,v:0}};let run=false,win=null;
  const rd=()=>{['A','B'].forEach(k=>{S[k].F=+el.querySelector(`[data-fm="${k}F"]`).value;S[k].m=+el.querySelector(`[data-fm="${k}m"]`).value;el.querySelector(`[data-fo="${k}F"]`).textContent=S[k].F+' N';el.querySelector(`[data-fo="${k}m"]`).textContent=S[k].m+' kg';
   el.querySelector(`[data-fo="${k}a"]`).innerHTML=`a = ${S[k].F} ÷ ${S[k].m} = <b>${+(S[k].F/S[k].m).toFixed(2)} m/s²</b>`})};
  const draw=()=>{const W=800;let s=`<rect width="${W}" height="300" fill="url(#gSky)"/><rect y="120" width="${W}" height="30" fill="#bdbdbd"/><rect y="260" width="${W}" height="30" fill="#bdbdbd"/><path d="M720,20V300" stroke="#562400" stroke-width="4" stroke-dasharray="10 8"/>${txt(720,16,'FINISH 20 m',{s:13})}`;
   ['A','B'].forEach((k,i)=>{const o=S[k],gy=120+i*140,x=90+o.x/20*600;s+=`<g>${Array.from({length:o.m},(_,j)=>`<rect x="${x-30+j*10-o.m*5+20}" y="${gy-62-j*0}" width="10" height="${10}" fill="#7a4b14"/>`).join('')}</g>`+box(x,gy,90,40,i?'#9fd3ef':'#f4b23a','Xe '+k+' · '+o.m+' kg')+`<circle cx="${x-28}" cy="${gy+2}" r="9" fill="#333"/><circle cx="${x+28}" cy="${gy+2}" r="9" fill="#333"/>`+arrow(x-60-o.F*1.6,gy-20,x-48,gy-20,C.push,8,'F = '+o.F+' N',[x-54-o.F*.8,gy-50])+(o.v>.05?arrow(x+52,gy-20,x+52+o.v*6,gy-20,C.vel,5):'')+txt(x,gy+26,'',{})});
   if(win)s+=txt(400,70,win==='tie'?'🤝 Hoà!':'🏆 Xe '+win+' thắng!',{s:30,c:'#8f0500',st:1});
   el.querySelector('.fm-svg').innerHTML=`<svg viewBox="0 0 800 300" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${defs}${s}</svg>`};
  el.addEventListener('input',()=>{rd();if(!run){S.A.x=S.B.x=S.A.v=S.B.v=0;win=null;draw()}});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;S.A.x=S.B.x=S.A.v=S.B.v=0;win=null;run=b.dataset.pk==='go';if(run)fx('pick');draw()});
  rd();draw();return loop(el,dt=>{if(!run)return;['A','B'].forEach(k=>{const o=S[k];if(o.x>=20)return;o.v+=o.F/o.m*dt*.35;o.x=Math.min(20,o.x+o.v*dt)});
   if(S.A.x>=20||S.B.x>=20){if(S.A.x>=20&&S.B.x>=20)win=Math.abs(S.A.v-S.B.v)<.01?'tie':(S.A.v>S.B.v?'A':'B');else win=S.A.x>=20?'A':'B';const aA=S.A.F/S.A.m,aB=S.B.F/S.B.m;if(Math.abs(aA-aB)<1e-9)win='tie';run=false;fx('win');
    const w=win;sp(w==='tie'?'A tie! Both carts have the same acceleration.':'Cart '+w+' wins, because it has a bigger acceleration.')}draw()})}};

/* 8. Newton's third law scenes */
LAB.n3={html:()=>`<div class="fclab"><div class="row" style="justify-content:center">${btn('bal','🎈 Bóng bay')}${btn('tug','🪢 Kéo co')}${btn('swim','🏊 Bơi đạp tường')}${btn('rocket','🚀 Tên lửa')}${btn('skate','⛸️ Đẩy nhau trên băng')}</div><div class="n3-svg"></div><p class="li n3-info"></p></div>`,
 mount(el){let sc='bal',t=0;const INFO={bal:['The balloon pushes the air backwards (action). The air pushes the balloon forwards (reaction).','Bóng đẩy khí ra phía sau (lực tác dụng – action) → khí đẩy bóng về phía trước (phản lực – reaction). Hai lực bằng nhau, ngược chiều.'],
  tug:['Team 1 pulls the rope, and the rope pulls back on team 1. When both teams pull with equal force, nobody moves.','Đội 1 kéo dây, dây kéo ngược lại đội 1. Hai đội kéo bằng nhau → dây không di chuyển.'],
  swim:['The swimmer pushes the wall backwards. The wall pushes the swimmer forwards.','Bạn bơi đạp tường về phía sau → tường đẩy bạn về phía trước.'],
  rocket:['The rocket pushes hot gas down. The gas pushes the rocket up.','Tên lửa đẩy khí nóng xuống dưới → khí đẩy tên lửa bay lên.'],
  skate:['The two skaters push each other with equal forces in opposite directions. The lighter skater moves away faster.','Hai bạn đẩy nhau với lực bằng nhau, ngược chiều. Bạn nhẹ hơn trượt ra xa nhanh hơn (a = F ÷ m).']};
  const info=()=>{el.querySelector('.n3-info').innerHTML=`${INFO[sc][0]}<br><span class="vn">🇻🇳 ${INFO[sc][1]}</span>`};
  const draw=()=>{const u=Math.min(1,t/3);let s='';const W=800;
   if(sc==='bal'){const x=300+u*380;s=ground(240,W)+bcar(x,240,1-u*.85,1.4)+(u<.98?[0,1,2,3].map(i=>`<circle cx="${x-150-i*26-(t*60%26)}" cy="${170+Math.sin(t*6+i)*6}" r="${8-i}" fill="#9fd3ef"/>`).join('')+arrow(x-110,120,x-230,120,C.act,9,'action: balloon pushes air')+arrow(x+90,120,x+210,120,C.rea,9,'reaction: air pushes balloon'):'')}
   if(sc==='tug'){s=tug(Math.sin(t*3)*4)+arrow(380,90,240,90,C.act,9,'team 1 pulls')+arrow(420,90,560,90,C.rea,9,'team 2 pulls')+txt(400,40,'Equal forces → no movement',{s:20,c:'#044529'})}
   if(sc==='swim'){const x=200+u*420;s=sea(150,W)+`<rect x="40" y="40" width="40" height="260" fill="#c9c9c9" stroke="#777" stroke-width="2"/>`+`<g transform="translate(${x},180)"><ellipse rx="70" ry="14" fill="#f2c29b"/><circle cx="74" cy="-4" r="16" fill="#f2c29b"/><path d="M60,-14Q74,-30 90,-14" fill="#c0281b"/></g>`+(u<.3?arrow(110,120,60,120,C.act,9,'swimmer pushes wall')+arrow(110,90,220,90,C.rea,9,'wall pushes swimmer'):'')}
   if(sc==='rocket'){const y=230-u*u*190;s=`<rect width="${W}" height="300" fill="#13294b"/>${Array.from({length:30},(_,i)=>`<circle cx="${(i*137)%W}" cy="${(i*71)%300}" r="1.5" fill="#fff"/>`).join('')}<g transform="translate(400,${f1(y)})"><path d="M0,-70Q24,-40 22,30H-22Q-24,-40 0,-70Z" fill="#eee" stroke="#999" stroke-width="2"/><circle cy="-20" r="9" fill="#7cc3e8"/><path d="M-22,10L-40,40H-22ZM22,10L40,40H22Z" fill="#c0281b"/><path d="M-14,32Q0,${70+Math.sin(t*20)*10} 14,32Z" fill="#f4b23a"/></g>`+arrow(470,y+40,470,y+120,C.act,9,'rocket pushes gas',[560,y+90])+arrow(330,y+40,330,y-60,C.rea,9,'gas pushes rocket',[230,y-10])}
   if(sc==='skate'){const d=u*240;s=`<rect width="${W}" height="300" fill="#e3f4fb"/><rect y="240" width="${W}" height="60" fill="#cdeefc"/>`+person(370-d*.5,240,'#1f5fae',u<.15?'push':'stand',false,1.25)+person(430+d,240,'#c0281b',u<.15?'push':'stand',true,.95)+txt(370-d*.5,96,'60 kg',{s:15})+txt(430+d,124,'30 kg',{s:15})+
    (u<.35?arrow(380,150,300,150,C.act,8,'')+arrow(420,150,500,150,C.rea,8,''):'')+txt(400,40,'Same force, different mass → lighter skater moves faster',{s:18,c:'#044529'})}
   el.querySelector('.n3-svg').innerHTML=`<svg viewBox="0 0 800 300" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${defs}<rect width="800" height="300" fill="url(#gSky)"/>${s}</svg>`};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;sc=b.dataset.pk;t=0;info();fx('pick');sp(INFO[sc][0])});
  info();return loop(el,dt=>{t+=dt;if(t>5.5&&sc!=='tug')t=0;draw()})}};

/* 9. balloon car race: mass, balloon, surface → time and speed */
LAB.race={html:()=>`<div class="fclab"><div class="rc-svg"></div><div class="three">
 <div class="li"><b>Khối lượng xe</b><br>${btn('m1','🪶 Nhẹ 0.1 kg')}${btn('m2','📦 Nặng 0.3 kg')}</div><div class="li"><b>Bóng bay</b><br>${btn('b1','🎈 Nhỏ')}${btn('b2','🎈🎈 To')}</div><div class="li"><b>Đường đua</b><br>${btn('s1','✨ Sàn trơn')}${btn('s2','🟫 Thảm nhám')}</div></div>
 <div class="row" style="justify-content:center">${btn('go','🏁 Chạy 5 m','')}<b class="rc-clock">⏱ 0.00 s</b></div><table class="rc-tab"><tr><th>Lần</th><th>Xe</th><th>Bóng</th><th>Đường</th><th>Thời gian</th><th>Speed = 5 ÷ t</th></tr></table></div>`,
 mount(el){let m=.1,bb=1,sf=1,x=0,v=0,t=0,run=false,n=0,stop=false;
  const sel=()=>el.querySelectorAll('[data-pk]').forEach(b=>{const k=b.dataset.pk;b.classList.toggle('gold',(k==='m1'&&m===.1)||(k==='m2'&&m===.3)||(k==='b1'&&bb===1)||(k==='b2'&&bb===2)||(k==='s1'&&sf===1)||(k==='s2'&&sf===2))});
  const draw=()=>{const W=800,X=60+x/5*640;const bl=run?Math.max(0,1-t/(1.2*bb)):1;
   el.querySelector('.rc-svg').innerHTML=`<svg viewBox="0 0 800 200" class="dsvg" font-family="Be Vietnam Pro,sans-serif">${defs}<rect width="800" height="200" fill="url(#gSky)"/><rect y="150" width="${W}" height="50" fill="${sf===1?'#e3d2b6':'#9c5a4a'}"/><path d="M60,150V90M700,150V90" stroke="#562400" stroke-width="4" stroke-dasharray="8 6"/>${txt(60,84,'START',{s:13})}${txt(700,84,'5 m',{s:13})}
   ${bcar(X,150,bl*(bb===2?1:.65),1)}${m>.2?`<rect x="${X-14}" y="96" width="28" height="18" fill="#7a4b14"/>`:''}${v>.05?arrow(X+70,80,X+70+v*40,80,C.vel,5,''):''}</svg>`;el.querySelector('.rc-clock').textContent='⏱ '+t.toFixed(2)+' s'};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;const k=b.dataset.pk;if(run)return;
   if(k==='m1')m=.1;if(k==='m2')m=.3;if(k==='b1')bb=1;if(k==='b2')bb=2;if(k==='s1')sf=1;if(k==='s2')sf=2;if(k==='go'){x=0;v=0;t=0;run=true;stop=false;fx('pick')}else{x=0;v=0;t=0;fx('tap')}sel();draw()});
  sel();draw();return loop(el,dt=>{if(!run)return;t+=dt;const thrust=t<1.2*bb?.35*bb:0;const fr=(sf===1?.04:.16)*m*10+.02*v*v;let a=(thrust-(v>0?fr:Math.min(fr,thrust)))/m;v=Math.max(0,v+a*dt);x+=v*dt;
   if(x>=5||(v<=0&&t>1.2*bb)){run=false;n++;const ok=x>=5;const row=document.createElement('tr');row.innerHTML=`<td>${n}</td><td>${m} kg</td><td>${bb===2?'to':'nhỏ'}</td><td>${sf===1?'trơn':'thảm'}</td><td>${ok?t.toFixed(2)+' s':'dừng ở '+x.toFixed(2)+' m'}</td><td>${ok?'<b>'+(5/t).toFixed(2)+' m/s</b>':'–'}</td>`;el.querySelector('.rc-tab').appendChild(row);fx(ok?'ok':'no');
    sp(ok?'Finished! Speed equals 5 divided by '+t.toFixed(1)+', about '+(5/t).toFixed(1)+' metres per second.':'The car stopped before the finish line. Friction slowed it down.')}draw()})}};

/* ---------- step-by-step animations (stg groups) ---------- */
const ST=R.ST={};
/* push & pull */
ST.pushpull={svg:SV(800,300,`<rect width="800" height="300" fill="url(#gSky)"/>${ground(250,800)}
${stg(0,person(170,250,'#044529','push')+box(260,250,90,80,'#d9a35b')+arrow(150,150,330,150,C.push,9,'PUSH →'))}
${stg(1,box(560,250,90,80,'#9fd3ef')+`<path d="M605,215H660" stroke="#a6782d" stroke-width="5"/>`+person(700,250,'#c0281b','pull',true)+arrow(640,150,770,150,C.push,9,'PULL →'))}
${stg(2,arrow(400,40,400,120,C.wt,8,'')+txt(470,70,'gravity pulls down',{s:16,c:C.wt}))}`),
 cap:[['A force is a push. When you push a box, it moves away from you.','Lực là một cú đẩy (push). Đẩy cái thùng → thùng đi ra xa bạn.'],['A force can also be a pull. Pulling brings the box towards you.','Lực cũng có thể là kéo (pull). Kéo → thùng đi về phía bạn.'],['Gravity is a force that pulls objects towards the centre of the Earth.','Trọng lực kéo mọi vật về phía tâm Trái Đất (hướng xuống).']]};
/* speed examples */
ST.speed={svg:SV(800,300,`<rect width="800" height="300" fill="#fffbe9"/>
${stg(0,`<rect x="60" y="80" width="420" height="40" rx="6" fill="#f4e1a6" stroke="#a6782d" stroke-width="2"/>${Array.from({length:8},(_,i)=>`<path d="M${60+i*60},80v16" stroke="#a6782d" stroke-width="2"/>${txt(60+i*60,140,i+' cm',{s:13})}`).join('')}<text x="80" y="72" font-size="40">🐌</text>${arrow(110,60,470,60,C.vel,5,'7 cm in 5.0 s',[290,40])}`)}
${stg(1,txt(620,80,'7 cm = 0.07 m',{s:22,c:'#044529'}))}
${stg(2,txt(620,130,'s = d ÷ t',{s:22,c:'#8f0500'})+txt(620,170,'= 0.07 ÷ 5.0',{s:22})+txt(620,210,'= 0.014 m/s',{s:26,c:'#8f0500'}))}
${stg(3,`<text x="60" y="250" font-size="40">🚗</text>${arrow(120,240,460,240,C.vel,5,'250 m in 1 minute = 60 s',[290,220])}`+txt(620,262,'250 ÷ 60 = 4.17 m/s',{s:22,c:'#8f0500'}))}`),
 cap:[['A snail takes 5.0 seconds to crawl 7 centimetres along a ruler.','Con ốc sên bò 7 cm trên thước hết 5,0 giây.'],['First, change centimetres to metres: 7 centimetres equals 0.07 metres.','Đổi cm ra mét trước: 7 cm = 0,07 m (chia 100).'],['Speed equals distance divided by time: 0.07 divided by 5.0 equals 0.014 metres per second.','Tốc độ = quãng đường ÷ thời gian = 0,07 ÷ 5,0 = 0,014 m/s.'],['A car drives 250 metres in one minute. One minute is 60 seconds, so the speed is 250 divided by 60, about 4.17 metres per second.','Ô tô đi 250 m trong 1 phút. 1 phút = 60 giây → 250 ÷ 60 ≈ 4,17 m/s.']]};
/* acceleration types */
ST.acc={svg:SV(800,330,`<rect width="800" height="330" fill="#fffbe9"/>
${[['+','Positive acceleration','speeds up',[2,4,7,11],'#0b7a3e'],['−','Negative acceleration','slows down',[11,7,4,2],'#c0281b'],['0','Zero acceleration','constant speed',[6,6,6,6],'#1f5fae']].map((r,k)=>stg(k,`${txt(20,60+k*100,r[1],{s:19,a:'start',c:r[4]})}${txt(20,84+k*100,'('+r[2]+')',{s:15,a:'start'})}${r[3].map((v,i)=>`<circle cx="${280+i*130}" cy="${66+k*100}" r="8" fill="${r[4]}"/>${arrow(290+i*130,66+k*100,290+i*130+v*9,66+k*100,r[4],5)}`).join('')}`)).join('')}`),
 cap:[['Positive acceleration: the object speeds up. The velocity arrows get longer.','Gia tốc dương: vật nhanh dần, mũi tên vận tốc dài dần.'],['Negative acceleration: the object slows down. The velocity arrows get shorter.','Gia tốc âm: vật chậm dần, mũi tên ngắn dần.'],['Zero acceleration: the speed stays the same.','Gia tốc bằng 0: tốc độ không đổi (hoặc đứng yên).']]};
/* Newton 2: F → a, 2F → 2a */
ST.n2={svg:SV(800,330,`<rect width="800" height="330" fill="#fffbe9"/><rect y="130" width="800" height="16" fill="#bdbdbd"/><rect y="290" width="800" height="16" fill="#bdbdbd"/>
${stg(0,box(220,130,110,60,'#9fd3ef','m')+arrow(80,100,160,100,C.push,8,'F',[110,80])+arrow(290,60,370,60,C.vel,6,'a',[330,44]))}
${stg(1,box(220,290,110,60,'#9fd3ef','m')+arrow(10,260,160,260,C.push,8,'2F',[80,240])+arrow(290,220,450,220,C.vel,6,'2a',[370,204]))}
${stg(2,txt(620,110,'F₁ : a₁',{s:30,c:'#8f0500'})+txt(620,270,'2F₁ : 2a₁',{s:30,c:'#8f0500'}))}
${stg(3,box(560,130,150,80,'#f4b23a','2m')+txt(640,40,'Same F, 2× mass → ½ a',{s:17,c:'#044529'}))}`),
 cap:[['A force F pushes a cart with mass m. The cart accelerates with acceleration a.','Lực F đẩy xe khối lượng m → xe có gia tốc a.'],['Double the force: 2F gives double the acceleration, 2a.','Lực gấp đôi (2F) → gia tốc gấp đôi (2a). Gia tốc tỉ lệ thuận với lực.'],['So acceleration is directly proportional to force.','Vậy gia tốc tỉ lệ thuận (directly proportional) với lực.'],['But if the mass is doubled, the same force gives only half the acceleration. Acceleration is inversely proportional to mass.','Nhưng nếu khối lượng gấp đôi, cùng lực đó chỉ cho một nửa gia tốc → gia tốc tỉ lệ nghịch với khối lượng.']]};
/* Newton 1: inertia (coin on card) */
ST.n1={svg:SV(800,320,`<rect width="800" height="320" fill="url(#gSky)"/>${ground(270,800)}
${stg(0,bcar(250,270,1,1.4)+txt(250,120,'at rest',{s:18,c:'#044529'}))}
${stg(1,bcar(450,270,.2,1.4)+arrow(530,170,680,170,C.vel,8,'keeps moving →')+txt(450,120,'balloon is empty',{s:16}))}
${stg(2,arrow(420,262,320,262,C.fric,8,'friction')+arrow(560,214,470,214,C.drag,8,'air resistance',[520,198]))}
${stg(3,txt(650,250,'stops 🛑',{s:22,c:'#8f0500'}))}`),
 cap:[['An object at rest stays at rest, unless a force acts on it.','Vật đang đứng yên sẽ đứng yên mãi nếu không có lực tác dụng.'],['When the balloon is empty, the car keeps moving. An object in motion stays in motion. This is inertia.','Bóng đã xẹp nhưng xe vẫn chạy tiếp: vật đang chuyển động sẽ tiếp tục chuyển động. Đó là quán tính.'],['Friction and air resistance act against the motion.','Ma sát và lực cản không khí tác dụng ngược chiều chuyển động.'],['They are unbalanced forces, so the car slows down and stops.','Đây là lực không cân bằng nên xe chậm dần rồi dừng lại.']]};
/* calculations */
const calc=(k,lines,col)=>stg(k,lines.map((l,i)=>txt(40,48+i*38+0,l,{s:i===lines.length-1?24:21,a:'start',c:i===lines.length-1?(col||'#8f0500'):'#562400'})).join(''));
ST.calcF={svg:SV(800,250,`<rect width="800" height="250" fill="#fffbe9"/>
<g>${calc(0,['A. Force to accelerate a 1000 kg car at 3 m/s²?','F = m × a','F = 1000 kg × 3 m/s²','F = 3000 N'])}</g>`),cap:[['How much force is needed to accelerate a 1000 kilogram car at 3 metres per second squared? F equals m times a, 1000 times 3, equals 3000 newtons.','Lực cần để xe 1000 kg tăng tốc 3 m/s²? F = m × a = 1000 × 3 = 3000 N.']]};
ST.calcA={svg:SV(800,250,`<rect width="800" height="250" fill="#fffbe9"/>${calc(0,['B. A 70 kg swimmer pushes the wall with 250 N.','a = F ÷ m','a = 250 N ÷ 70 kg','a ≈ 3.57 m/s²'])}`),cap:[['A 70 kilogram swimmer pushes the wall with a force of 250 newtons. a equals F divided by m, 250 divided by 70, about 3.57 metres per second squared.','Bạn bơi 70 kg đạp tường với lực 250 N. a = F ÷ m = 250 ÷ 70 ≈ 3,57 m/s².']]};
ST.calcM={svg:SV(800,250,`<rect width="800" height="250" fill="#fffbe9"/>${calc(0,['D. A dancer lifts a partner: F = 200 N, a = 2.5 m/s².','m = F ÷ a','m = 200 N ÷ 2.5 m/s²','m = 80 kg'])}`),cap:[['A dancer lifts a partner with a force of 200 newtons and an acceleration of 2.5. m equals F divided by a, 200 divided by 2.5, equals 80 kilograms.','Vũ công nâng bạn diễn với lực 200 N, gia tốc 2,5 m/s². m = F ÷ a = 200 ÷ 2,5 = 80 kg.']]};

/* list of every sentence the labs may say (for recording) */
R.LABSAY=()=>{const o=[];const add=s=>o.push(s);
 ['The car moves away quickly at a constant speed. The line is steep.','The car moves away slowly. The line is less steep.','The car speeds up. The distance-time line curves upwards and the speed-time line goes up.','The car is at rest. The line is flat.','The car comes back towards the start. The line goes down.',
 'At first base: distance 90 feet, displacement 90 feet.','At second base: distance 180 feet, but displacement is only 127 feet.','At third base: distance 270 feet, displacement 90 feet.','Back home: distance 360 feet, displacement 0 feet!',
 'Speeding up: positive acceleration.','Constant speed in a straight line: zero acceleration.','Slowing down: negative acceleration.','Turning: the speed is the same, but the direction changes, so the velocity changes. This is also acceleration!',
 'Ice is smooth. Friction is very small.','Wood: medium friction.','Carpet is rough. Friction is large, so it is harder to push.','The parachute has a large surface, so the drag is large. Drag equals weight, so it falls at a slow, steady speed.',
 'A tie! Both carts have the same acceleration.','Cart A wins, because it has a bigger acceleration.','Cart B wins, because it has a bigger acceleration.',
 'The balloon pushes the air backwards (action). The air pushes the balloon forwards (reaction).','Team 1 pulls the rope, and the rope pulls back on team 1. When both teams pull with equal force, nobody moves.','The swimmer pushes the wall backwards. The wall pushes the swimmer forwards.','The rocket pushes hot gas down. The gas pushes the rocket up.','The two skaters push each other with equal forces in opposite directions. The lighter skater moves away faster.',
 'The car stopped before the finish line. Friction slowed it down.'].forEach(add);
 [LAB.triS.S,LAB.triF.S].forEach(S=>Object.values(S.say).forEach(add));return o};
})();
