/* Graphs 1 & 2 · vẽ lưới toạ độ SVG (hình tĩnh, hình động từng bước, bảng vẽ cho học sinh) */
(function(){
const GR=window.GR={};
const C={ink:'#562400',grid:'#ead7b6',grid5:'#d9bd8f',ax:'#562400',red:'#c0281b',green:'#0b6b3a',gold:'#c8913a',blue:'#1f5fae',pur:'#7a3fa0',mute:'#a07a52'};
GR.C=C;
const f1=n=>Math.round(n*100)/100;
const MINUS='−';
const num=n=>(n<0?MINUS+Math.abs(n):String(n));
GR.num=num;
/* format y = mx + b */
GR.eq=(m,b)=>{let s='y = ';const fr=v=>{if(Number.isInteger(v))return String(Math.abs(v));const r=frac(Math.abs(v));return r};
 if(m===0)s+=num(b);else{s+=(m<0?MINUS:'')+(Math.abs(m)===1?'':fr(m))+'x';if(b)s+=(b<0?' '+MINUS+' ':' + ')+Math.abs(b)}return s};
function frac(v){for(let d=2;d<=12;d++){const n=Math.round(v*d);if(Math.abs(n/d-v)<1e-9)return n+'/'+d}return String(f1(v))}
GR.frac=v=>Number.isInteger(v)?num(v):(v<0?MINUS:'')+frac(Math.abs(v));

/* geometry of a grid spec */
function geo(o){const x0=o.x[0],x1=o.x[1],y0=o.y[0],y1=o.y[1],sx=o.sx||1,sy=o.sy||1;
 const nx=(x1-x0)/sx,ny=(y1-y0)/sy;const u=o.u||Math.max(26,Math.min(46,560/Math.max(nx,ny)));
 const m=o.m||34,W=nx*u+2*m,H=ny*u+2*m;
 return {x0,x1,y0,y1,sx,sy,u,m,W,H,X:x=>f1(m+(x-x0)/sx*u),Y:y=>f1(m+(y1-y)/sy*u)}}
GR.geo=geo;
const stg=(k,s)=>k==null?s:`<g class="stg" data-k="${k}">${s}</g>`;
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.sz||15}" font-weight="${o.w||700}" fill="${o.c||C.ink}" text-anchor="${o.a||'middle'}" ${o.it?'font-style="italic"':''} paint-order="stroke" stroke="#fffbe9" stroke-width="${o.halo==null?4:o.halo}" stroke-linejoin="round">${s}</text>`;
GR.defs=`<defs><marker id="arH" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${C.ink}"/></marker>
<marker id="arG" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${C.gold}"/></marker>
<marker id="arR" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${C.red}"/></marker>
<marker id="arB" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${C.blue}"/></marker></defs>`;

/* clip an infinite line y=mx+b (or through 2 points) to the grid box */
function clip(g,x1,y1,x2,y2){const P=[];const add=(x,y)=>{if(x>=g.x0-1e-9&&x<=g.x1+1e-9&&y>=g.y0-1e-9&&y<=g.y1+1e-9&&!P.some(p=>Math.abs(p[0]-x)<1e-9&&Math.abs(p[1]-y)<1e-9))P.push([x,y])};
 if(Math.abs(x2-x1)<1e-12){add(x1,g.y0);add(x1,g.y1)}else{const m=(y2-y1)/(x2-x1),b=y1-m*x1;add(g.x0,m*g.x0+b);add(g.x1,m*g.x1+b);if(Math.abs(m)>1e-12){add((g.y0-b)/m,g.y0);add((g.y1-b)/m,g.y1)}}
 if(P.length<2)return null;P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return [P[0],P[P.length-1]]}
GR.clip=clip;

/* the grid itself */
function grid(g,o){let s='';const lab=o.lab!==false;
 const sc=o.hideScale;
 for(let i=0;i<=(g.x1-g.x0)/g.sx+1e-9;i++){const x=g.x0+i*g.sx,px=g.X(x);s+=`<path d="M${px},${g.m}V${g.H-g.m}" stroke="${C.grid}" stroke-width="1.2"/>`}
 for(let i=0;i<=(g.y1-g.y0)/g.sy+1e-9;i++){const y=g.y0+i*g.sy,py=g.Y(y);s+=`<path d="M${g.m},${py}H${g.W-g.m}" stroke="${C.grid}" stroke-width="1.2"/>`}
 return `<rect x="${g.m}" y="${g.m}" width="${g.W-2*g.m}" height="${g.H-2*g.m}" fill="#fff" />`+s}
function axes(g,o){const k=o.axk||{};const ax0=Math.min(Math.max(0,g.x0),g.x1),ay0=Math.min(Math.max(0,g.y0),g.y1);
 const xa=`<path class="dr" pathLength="1" d="M${g.m-12},${g.Y(ay0)}H${g.W-g.m+14}" stroke="${C.ax}" stroke-width="2.6" marker-end="url(#arH)"/>`+T(g.W-g.m+10,g.Y(ay0)-10,'x',{it:1,sz:19});
 const ya=`<path class="dr" pathLength="1" d="M${g.X(ax0)},${g.H-g.m+12}V${g.m-14}" stroke="${C.ax}" stroke-width="2.6" marker-end="url(#arH)"/>`+T(g.X(ax0)+14,g.m-8,'y',{it:1,sz:19});
 let xl='',yl='';const lab=o.lab!==false;
 if(lab){for(let i=0;i<=(g.x1-g.x0)/g.sx+1e-9;i++){const x=g.x0+i*g.sx;if(Math.abs(x)<1e-9)continue;const t=o.hideX?'?':num(f1(x));
   xl+=`<path d="M${g.X(x)},${g.Y(ay0)-4}V${g.Y(ay0)+4}" stroke="${C.ax}" stroke-width="2"/>`+T(g.X(x),g.Y(ay0)+20,t,{sz:15,w:700})}
  for(let i=0;i<=(g.y1-g.y0)/g.sy+1e-9;i++){const y=g.y0+i*g.sy;if(Math.abs(y)<1e-9)continue;const t=o.hideY?'?':num(f1(y));
   yl+=`<path d="M${g.X(ax0)-4},${g.Y(y)}H${g.X(ax0)+4}" stroke="${C.ax}" stroke-width="2"/>`+T(g.X(ax0)-8,g.Y(y)+5,t,{sz:15,w:700,a:'end'})}
  if(g.x0<=0&&g.y0<=0&&o.ok==null)xl+=T(g.X(0)-9,g.Y(0)+20,'0',{sz:15,w:700})}
 return k.lx!=null||k.ly!=null?stg(k.x,xa)+stg(k.y,ya)+stg(k.lx,xl)+stg(k.ly,yl):stg(k.x,xa+xl)+stg(k.y,ya+yl)}
function quads(g,o){const k=o.qk==null?null:o.qk;const cx=(g.X(g.x1)+g.X(0))/2,cx2=(g.X(g.x0)+g.X(0))/2,cy=(g.Y(g.y1)+g.Y(0))/2,cy2=(g.Y(g.y0)+g.Y(0))/2;
 const one=(x,y,r,s,c,kk)=>stg(kk,`<g opacity=".9">${T(x,y-4,r,{sz:24,c,w:800})}${T(x,y+18,s,{sz:15,c,w:700})}</g>`);
 const ks=Array.isArray(k)?k:[k,k,k,k];
 return one(cx,cy,'I','(+, +)',C.red,ks[0])+one(cx2,cy,'II','(−, +)',C.blue,ks[1])+one(cx2,cy2,'III','(−, −)',C.green,ks[2])+one(cx,cy2,'IV','(+, −)',C.pur,ks[3])}

/* arrowhead drawn as its own shape so it can appear after the line has drawn */
function ah(x1,y1,x2,y2,c,cls){const a=Math.atan2(y2-y1,x2-x1),L=15,W=8;const bx=x2-Math.cos(a)*L,by=y2-Math.sin(a)*L;
 return `<path class="${cls||'ah'}" d="M${f1(x2)},${f1(y2)}L${f1(bx-Math.sin(a)*W)},${f1(by+Math.cos(a)*W)}L${f1(bx+Math.sin(a)*W)},${f1(by-Math.cos(a)*W)}Z" fill="${c}"/>`}
/* elements */
function el(g,e){const c=e.c||C.red;let s='';
 if(e.sh){const [a,b,cc,d]=e.sh;s=`<rect x="${g.X(Math.min(a,cc))}" y="${g.Y(Math.max(b,d))}" width="${Math.abs(g.X(cc)-g.X(a))}" height="${Math.abs(g.Y(d)-g.Y(b))}" fill="${c}" opacity="${e.op||.13}"/>`}
 else if(e.ln){let p;if(e.ln.length===2){const [m,b]=e.ln;p=clip(g,0,b,1,m+b)}else{const [a,b,cc,d]=e.ln;p=clip(g,a,b,cc,d)}
  if(p){s=`<path ${e.dash?'stroke-dasharray="10 8"':'class="dr" pathLength="1"'} d="M${g.X(p[0][0])},${g.Y(p[0][1])}L${g.X(p[1][0])},${g.Y(p[1][1])}" stroke="${c}" stroke-width="${e.w||4}" stroke-linecap="round" marker-start="${e.arr===false?'':'url(#arR)'}" marker-end="${e.arr===false?'':'url(#arR)'}"/>`;
   if(e.t){const tp=e.tp||[p[1][0],p[1][1]];s+=T(g.X(tp[0])+(e.tdx||-8),g.Y(tp[1])+(e.tdy||22),e.t,{c,sz:e.sz||17,a:e.ta||'end'})}}}
 else if(e.sg){const [a,b,cc,d]=e.sg;s=`<path ${e.dash?'stroke-dasharray="8 7"':'class="dr" pathLength="1"'} d="M${g.X(a)},${g.Y(b)}L${g.X(cc)},${g.Y(d)}" stroke="${c}" stroke-width="${e.w||4}" stroke-linecap="round"/>`+(e.arr?ah(g.X(a),g.Y(b),g.X(cc),g.Y(d),c):'')}
 else if(e.mv){/* walk from origin: along x, then up/down y */const [x,y]=e.mv;const o0=e.from||[0,0];const X0=g.X(o0[0]),Y0=g.Y(o0[1]),X1=g.X(x),Y1=g.Y(y);
  s=`<g class="mvp">`+(x!==o0[0]?`<path class="dr" pathLength="1" d="M${X0},${Y0}H${X1-(X1>X0?6:-6)}" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>`+ah(X0,Y0,X1,Y0,C.gold):'')+
   (y!==o0[1]?`<path class="dr d2" pathLength="1" d="M${X1},${Y0}V${Y1-(Y1>Y0?6:-6)}" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`+ah(X1,Y0,X1,Y1,C.blue,'ah ah2'):'')+
   (e.lx!==false&&x!==o0[0]?T((X0+X1)/2,Y0+(y<o0[1]?-10:22),(x-o0[0]>0?'→ ':'← ')+Math.abs(x-o0[0]),{c:'#9a6a1c',sz:15}):'')+
   (y!==o0[1]&&e.lx!==false?T(X1+(x<0?-12:12),(Y0+Y1)/2+5,(y-o0[1]>0?'↑ ':'↓ ')+Math.abs(y-o0[1]),{c:C.blue,sz:15,a:x<0?'end':'start'}):'')+'</g>'}
 else if(e.p){const [x,y]=e.p;s=`<circle class="pp" cx="${g.X(x)}" cy="${g.Y(y)}" r="${e.r||7}" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;
  if(e.t){const tp=e.tp||'ne';const dx={ne:10,nw:-10,se:10,sw:-10,n:0,s:0,e:12,w:-12}[tp],dy={ne:-10,nw:-10,se:22,sw:22,n:-14,s:26,e:5,w:5}[tp];
   s+=T(g.X(x)+dx,g.Y(y)+dy,e.t,{c,sz:e.sz||18,a:dx>0?'start':dx<0?'end':'middle'})}}
 else if(e.tri){/* rise / run staircase between two points */const [a,b,cc,d]=e.tri;const ru=cc-a,ri=d-b;const XA=g.X(a),YA=g.Y(b),XB=g.X(cc),YB=g.Y(d);
  s=`<path class="dr" pathLength="1" d="M${XA},${YA}H${XB-(XB>XA?6:-6)}" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>`+ah(XA,YA,XB,YA,C.gold)+
   `<path class="dr d2" pathLength="1" d="M${XB},${YA}V${YB-(YB>YA?6:-6)}" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>`+ah(XB,YA,XB,YB,C.blue,'ah ah2')+
   T((XA+XB)/2,YA+(ri>0?24:-10),'run = '+num(ru),{c:'#9a6a1c',sz:16})+
   T(XB+(ru>0?12:-12),(YA+YB)/2+5,'rise = '+num(ri),{c:C.blue,sz:16,a:ru>0?'start':'end'})}
 else if(e.tx){s=T(g.X(e.tx[0]),g.Y(e.tx[1]),e.s,{c:e.c||C.ink,sz:e.sz||16,a:e.a||'middle',w:e.w||800})}
 else if(e.ring){const [x,y]=e.ring;s=`<circle cx="${g.X(x)}" cy="${g.Y(y)}" r="11" fill="none" stroke="${e.c||C.green}" stroke-width="3" stroke-dasharray="5 4"/>`}
 return stg(e.k,s)}

/* static (or step-by-step) figure → svg string */
GR.svg=(o,cls)=>{const g=geo(o);let s=GR.defs+grid(g,o);
 if(o.under)s+=o.under.map(e=>el(g,e)).join('');
 if(o.quad)s+=quads(g,o);
 s+=axes(g,o);
 if(o.ok!=null)s+=stg(o.ok,T(g.X(0)-14,g.Y(0)-10,'O',{it:1,sz:17,c:C.red}));
 s+=(o.el||[]).map(e=>el(g,e)).join('');
 return `<svg viewBox="0 0 ${f1(g.W)} ${f1(g.H)}" class="dsvg gsvg${cls?' '+cls:''}" font-family="Be Vietnam Pro,sans-serif">${s}</svg>`};

/* ---------- interactive board for students ----------
 spec o (grid) + student answer a={p:[[x,y]],l:[[x1,y1,x2,y2]]} + anchor + feedback
 returns svg markup; app.js handles the pointer → data conversion via GR.hit */
GR.board=(o,a,anchor,fb)=>{const g=geo(o);const A=a||{p:[],l:[]};let s=GR.defs+grid(g,o);
 if(o.quad)s+=quads(g,o);s+=axes(g,o);
 s+=(o.el||[]).map(e=>el(g,Object.assign({},e,{k:null}))).join('');
 /* feedback: expected answer drawn faintly */
 if(fb&&fb.show){(fb.lines||[]).forEach(L=>{s+=el(g,{ln:L,c:C.green,w:3,dash:1,arr:false})});(fb.pts||[]).forEach(p=>{s+=el(g,{ring:p})})}
 A.l.forEach((L,i)=>{const p=clip(g,L[0],L[1],L[2],L[3]);if(!p)return;const bad=fb&&fb.badL&&fb.badL.includes(i),good=fb&&fb.goodL&&fb.goodL.includes(i);
  s+=`<path d="M${g.X(p[0][0])},${g.Y(p[0][1])}L${g.X(p[1][0])},${g.Y(p[1][1])}" stroke="${bad?C.red:good?C.green:C.blue}" stroke-width="4.5" stroke-linecap="round" data-gl="${i}"/>`});
 A.p.forEach((P,i)=>{const bad=fb&&fb.badP&&fb.badP.includes(i),good=fb&&fb.goodP&&fb.goodP.includes(i);
  s+=`<circle cx="${g.X(P[0])}" cy="${g.Y(P[1])}" r="8" fill="${bad?C.red:good?C.green:C.blue}" stroke="#fff" stroke-width="2.5" class="pp"/>`;
  if(o.showXY!==false)s+=T(g.X(P[0])+11,g.Y(P[1])-11,`(${num(P[0])}, ${num(P[1])})`,{sz:13,c:bad?C.red:good?C.green:C.blue,a:'start'})});
 if(anchor)s+=`<circle cx="${g.X(anchor[0])}" cy="${g.Y(anchor[1])}" r="13" fill="none" stroke="${C.gold}" stroke-width="4" class="pulse"/>`;
 s+=`<circle class="ghost" r="9" cx="-50" cy="-50" fill="${C.gold}" opacity=".55" pointer-events="none"/>`;
 return `<svg viewBox="0 0 ${f1(g.W)} ${f1(g.H)}" class="dsvg gsvg board" font-family="Be Vietnam Pro,sans-serif">${s}</svg>`};
/* screen point → nearest grid intersection (data units) or null if outside */
GR.hit=(o,svg,ev)=>{const g=geo(o);const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const m=svg.getScreenCTM();if(!m)return null;const q=pt.matrixTransform(m.inverse());
 const gx=Math.round((q.x-g.m)/g.u),gy=Math.round((q.y-g.m)/g.u);const x=g.x0+gx*g.sx,y=g.y1-gy*g.sy;
 if(x<g.x0-1e-9||x>g.x1+1e-9||y<g.y0-1e-9||y>g.y1+1e-9)return null;
 const dist=Math.hypot(q.x-(g.m+gx*g.u),q.y-(g.m+gy*g.u));return {x:f1(x),y:f1(y),px:g.m+gx*g.u,py:g.m+gy*g.u,d:dist,u:g.u}};
})();
