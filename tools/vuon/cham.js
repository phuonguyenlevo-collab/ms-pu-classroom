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
