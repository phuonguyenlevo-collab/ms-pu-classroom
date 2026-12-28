/* Phố IELTS: mọi thứ biết cử động và biết trả lời khi bấm.
   Hình nào có data-i="tên" thì bấm được: thêm phản ứng mới = thêm 1 mục trong ACT.
   Một canvas phủ màn hình vẽ cánh hoa, đom đóm, sóng nước, vòng nước. Mức cánh hoa lưu ở pho-roi = nhieu | it | tat (tat = tắt luôn cảnh động). */
window.PHODONG=(function(){
const $=q=>document.querySelector(q),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],root=document.documentElement;
const LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const TEN={nhieu:'nhiều',it:'ít',tat:'tắt'};
let muc=LS.get('pho-roi');if(!TEN[muc])muc=matchMedia('(prefers-reduced-motion:reduce)').matches?'tat':'nhieu';root.dataset.dong=muc;
const toi=()=>root.dataset.t==='toi',onpho=()=>document.body.classList.contains('onpho')&&!!$('#st');

/* ---- tiếng: dùng tone() của trang ---- */
const T=(...a)=>{try{tone(...a)}catch(e){}};
function luot(f,g,d,v,type){try{const c=ac(),o=c.createOscillator(),q=c.createGain(),t=c.currentTime+.01;o.type=type||'sine';o.frequency.setValueAtTime(f[0],t);f.slice(1).forEach((x,i)=>o.frequency.exponentialRampToValueAtTime(x,t+d*(i+1)/(f.length-1)));q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(v,t+.03);q.gain.setValueAtTime(v,t+d*.55);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q);q.connect(c.destination);o.start(t);o.stop(t+d+.03)}catch(e){}}
const S={ding(){T(1568,0,.5,.09,'sine');T(1568,.2,.7,.09,'sine')},toot(){T(262,0,.5,.08);T(330,0,.5,.05)},meo(){luot([560,880,760,520],0,.55,.07,'triangle')},ring(){[0,.09,.18,.27].forEach(t=>T(2093,t,.16,.045,'sine'))},plop(){luot([420,900],0,.12,.08)},leaf(){[0,.05,.11].forEach(t=>T(R(1500,2300),t,.07,.018,'sine'))},lamp(on){T(on?1175:880,0,.16,.06,'sine')},hi(){T(784,0,.14,.06);T(1047,.1,.2,.06)},star(){[1319,1568,2093,2637].forEach((f,i)=>T(f,i*.07,.4,.04,'sine'))},wing(){[0,.07,.14,.21].forEach(t=>luot([300,520],0,.06,.03))},up(){[523,659,784].forEach((f,i)=>T(f,i*.09,.3,.05,'sine'))}};

/* ---- câu nói khi bấm vào người: cụm hay dùng trong bài IELTS ---- */
const NOI=[['make steady progress','tiến bộ đều đặn'],['take a short break','nghỉ một chút'],['meet a deadline','kịp hạn nộp bài'],['broaden your horizons','mở mang tầm mắt'],['pay close attention','chú ý thật kỹ'],['keep up the good work','cứ giữ phong độ nhé'],['a sharp increase','tăng mạnh'],['remain stable','giữ ổn định'],['reach a peak','đạt đỉnh'],['play a vital role','đóng vai trò quan trọng'],['in the long run','về lâu dài'],['strike a balance','giữ cân bằng'],['raise awareness','nâng cao nhận thức'],['a wide range of','rất nhiều loại'],['build confidence','xây sự tự tin'],['on the whole','nhìn chung']];
let nn=Math.random()*NOI.length|0;
function bub(el,en,vi){document.querySelectorAll('.bub').forEach(b=>b.remove());const r=el.getBoundingClientRect(),d=document.createElement('div');d.className='bub';const b=document.createElement('b');b.textContent=en;d.append(b);if(vi){const i=document.createElement('span');i.textContent=vi;d.append(i)}document.body.append(d);
 const w=d.offsetWidth,x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)),y=Math.max(8,r.top-d.offsetHeight-12);d.style.left=x+'px';d.style.top=y+'px';d.style.setProperty('--mx',Math.max(16,Math.min(w-16,r.left+r.width/2-x))+'px');setTimeout(()=>d.remove(),vi?3400:1600)}
const an=(el,k,o)=>{if(!el||!el.animate)return;el.style.transformBox='fill-box';el.style.transformOrigin=(o&&o.g)||'50% 100%';return el.animate(k,Object.assign({duration:700,easing:'ease-out'},o))};
const tr=(...a)=>a.map(t=>({transform:t}));
const nhun=(el,h=26)=>an(el,tr('none','scale(1.08,.9)',`translateY(-${h}px) scale(.96,1.06)`,'scale(1.05,.95)','none'),{duration:620});
/* tăng tốc rồi chậm lại từ từ */
function phong(el,x){const a=el.getAnimations&&el.getAnimations()[0];if(!a)return;a.updatePlaybackRate(x);clearTimeout(el._p);el._p=setTimeout(()=>a.updatePlaybackRate(1),2600)}
const giua=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r]};

const ACT={
 tram(el){S.ding();const c=el.closest('.tram');phong(c,5);nhun(el.querySelector('.in')||el,12);bub(el,'All aboard! Next stop: Band 9','Mời lên xe, trạm tới: Band 9');const[x,,r]=giua(el);for(let i=0;i<9;i++)hat({k:'khoi',x:r.left+R(0,20),y:r.bottom-R(4,18),vx:R(-90,-30),vy:R(-30,-6),r:R(4,9),d:.9})},
 boat(el){S.toot();phong(el.closest('.sail'),6);an(el.querySelector('.in'),tr('rotate(0)','rotate(-9deg)','rotate(8deg)','rotate(-5deg)','rotate(3deg)','rotate(0)'),{duration:1500,g:'50% 80%'});const[x,,r]=giua(el);for(let i=0;i<4;i++)vong(x+R(-40,40),r.bottom-6,i*.16);for(let i=0;i<10;i++)hat({k:'giot',x:x+R(-50,50),y:r.bottom-10,vx:R(-70,70),vy:R(-190,-90),g:420,r:R(2,4),d:.9});bub(el,'Ahoy! Fresh fruit!','Trái cây tươi đây')},
 lamp(el){const on=toi()?el.classList.toggle('off'):!el.classList.toggle('sang');S.lamp(!on);const[x,,r]=giua(el);an(el,tr('none','rotate(2.5deg)','rotate(-2deg)','none'),{duration:600});if(!on)for(let i=0;i<8;i++)hat({k:'lua',x:x+R(-8,8),y:r.top+18,vx:R(-50,50),vy:R(-60,20),r:R(1.5,3),d:1.1})},
 man(el){S.hi();const g=el.querySelector('.in');nhun(g,16);const[en,vi]=NOI[nn++%NOI.length];bub(el,en,vi)},
 cat(el){S.meo();nhun(el.querySelector('.in'),30);const[x,,r]=giua(el);for(let i=0;i<5;i++)hat({k:'tim',x:x+R(-14,14),y:r.top,vx:R(-20,20),vy:R(-70,-35),r:R(5,8),d:1.3});bub(el,'Meow!')},
 bike(el){S.ring();an(el,tr('none','rotate(-5deg)','rotate(4deg)','rotate(-2deg)','none'),{duration:500})},
 tree(el){S.leaf();an(el,tr('none','rotate(3deg)','rotate(-3deg)','rotate(2deg)','none'),{duration:800});const[x,y,r]=giua(el),h=el.dataset.p;for(let i=0;i<14;i++)hoa(R(r.left,r.right),R(r.top,y),h?null:'la')},
 bush(el){S.leaf();an(el,tr('none','scale(1.08,.92)','scale(.96,1.05)','none'),{duration:500});const[x,y,r]=giua(el);for(let i=0;i<2;i++)hat({k:'buom',x:x+R(-12,12),y:r.top,vx:R(-40,40),vy:R(-60,-35),r:R(6,8),d:3.6,c:pick(['#f6b93f','#ef8fae','#7fb4e6'])})},
 chim(el){if(el._b)return;el._b=1;S.wing();const k=[...el.querySelectorAll('.cb')];k.forEach((c,i)=>{const x=R(160,420)*(i%2?1:-1);c.classList.add('bay');const a=c.animate([{transform:'none',opacity:1},{transform:`translate(${x*.5}px,-240px)`,opacity:1,offset:.6},{transform:`translate(${x}px,-560px)`,opacity:0}],{duration:1900,delay:i*90,easing:'ease-in',fill:'forwards'});a.onfinish=()=>setTimeout(()=>{c.animate([{transform:`translate(${-x}px,-420px)`,opacity:0},{transform:'none',opacity:1}],{duration:1700,easing:'ease-out'}).onfinish=()=>{c.classList.remove('bay');el._b=0};a.cancel()},3500)})},
 icon(el){S.up();nhun(el,14);const[x,y,r]=giua(el);sao(x,r.top,8)},
 cua(el){S.leaf();const[x,y,r]=giua(el);for(let i=0;i<10;i++)hoa(R(r.left,r.right),R(r.top,y))}
};
/* những thứ nằm trên trời, phía sau con phố */
const TROI=[['.bln .hop',el=>{S.up();const g=$('.bln .in');an(g,tr('none','translateY(-90px) rotate(-5deg)','translateY(-60px) rotate(4deg)','none'),{duration:3200,easing:'ease-in-out',g:'50% 0'});const[x,y,r]=giua(el);for(let i=0;i<16;i++)hoa(x+R(-30,30),r.bottom);bub(el,'What a view!','Cảnh đẹp quá')}],
 ['.sun',el=>{S.star();an(el,tr('scale(1)','scale(1.18)','scale(1)'),{duration:900,g:'50% 50%'});const[x,y]=giua(el);sao(x,y,14)}],
 ['.moon path',el=>{S.star();for(let i=0;i<4;i++)setTimeout(bang,i*260)}]];

/* ---- canvas ---- */
let cv,cx,W=0,H=0,D=1,raf=0,last=0,sl=0,gio=0,mx=-999,my=-999;const P=[],VG=[],B=[];
const MAU=['#f7a8bd','#fbd0da','#fff1f3','#f48fa8','#ffdf9a'],LA=['#7fb95c','#a7cf7a','#e9b44c','#5f9e62'];
function hoa(x,y,k,nen){P.push({k:'hoa',x,y,vx:R(-14,14),vy:R(26,54),r:R(5,9),a:R(0,6.3),va:R(-1.6,1.6),f:R(0,6.3),vf:R(1.4,3),c:pick(k==='la'?LA:MAU),nen,z:R(.35,1)})}
function hat(o){P.push(Object.assign({g:0,t:0,a:R(0,6.3)},o));chay()}
function vong(x,y,t=0){VG.push({x,y,t:-t});chay()}
const sao=(x,y,n)=>{for(let i=0;i<n;i++){const a=i/n*6.283;hat({k:'sao',x,y,vx:Math.cos(a)*R(60,130),vy:Math.sin(a)*R(60,130),g:60,r:R(3,6),d:1})}};
function bang(){B.push({x:R(W*.3,W),y:R(0,H*.22),t:0});chay()}
const so=()=>muc==='tat'?0:Math.round((muc==='it'?16:46)*Math.min(1,Math.max(.5,W/1300)));
const nuoc=()=>{const s=$('#st');if(!s)return null;const r=s.getBoundingClientRect(),k=r.height/900;return{y0:r.top+798*k,y1:r.top+900*k,x:r.left,k}};
function co(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
function chay(){if(!raf&&cv){last=performance.now();raf=requestAnimationFrame(ve)}}
function tim(c,x,y,r){c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.7,y-r*1.4,x,y-r*.4);c.bezierCurveTo(x+r*.7,y-r*1.4,x+r*1.7,y-r*.2,x,y+r);c.fill()}
let fly=[],sao1=6,ca=5;
function ve(now){raf=0;const dt=Math.min(.05,(now-last)/1000);last=now;const c=cx,pho=onpho()&&!document.hidden,dem=toi(),n=pho?nuoc():null,tt=now/1000;
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);gio*=1-2.2*dt;
 let ds=0;if(pho){const q=$('#sc').scrollLeft;ds=q-sl;sl=q;if(Math.abs(ds)>400)ds=0}
 if(pho&&muc!=='tat'){
  /* sóng lăn tăn và ánh nước, chỉ vẽ phần đang thấy */
  const bo=[...document.querySelectorAll('.boat')].map(b=>b.getBoundingClientRect()).filter(r=>r.right>0&&r.left<W);c.lineCap='round';
  for(let i=0;i<3;i++)for(let j=0,st=(118+i*24)*n.k,m=Math.ceil(W/st)+2;j<m;j++){const id=Math.floor(-n.x/st)+j,h=Math.abs(Math.sin(id*12.9+i*78.2)*43758.5)%1,w=(26+h*26)*n.k,y=n.y0+(16+i*31+h*16)*n.k+Math.sin(tt*1.3+id)*1.6,x=n.x+id*st+h*40*n.k+Math.sin(tt*.55+id*1.7+i)*16*n.k;
   if(bo.some(r=>x+w>r.left&&x-w<r.right&&y>r.top+r.height*.45))continue;const a=.35+.45*Math.sin(tt*1.6+id*2.1+i);if(a<.05)continue;c.globalAlpha=a*(dem?.75:1);c.strokeStyle=dem?(h>.55?'#ffd68a':'#6c75b8'):'#ecfbff';c.lineWidth=(2.4+h)*n.k+.6;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w/2,y-5*n.k,x,y);c.quadraticCurveTo(x+w/2,y+5*n.k,x+w,y);c.stroke()}
  c.globalAlpha=1;
  let nh=0;for(const p of P)if(p.nen)nh++;const muon=dem?Math.round(so()*.55):so();if(nh<muon&&Math.random()<dt*muon*.32)hoa(R(-60,W),-14,Math.random()<.22?'la':null,1);
  if(nh<muon*.5&&!ve.d){ve.d=1;for(let i=0;i<muon*.6;i++)hoa(R(0,W),R(0,H*.7),Math.random()<.22?'la':null,1)}
  /* đom đóm buổi tối */
  const sl2=dem?Math.round(so()*.5):0;while(fly.length<sl2)fly.push({x:R(0,W),y:R(H*.35,H*.86),s:R(0,9),v:R(.4,1)});if(fly.length>sl2)fly.length=sl2;
  for(const f of fly){f.x+=Math.sin(tt*f.v+f.s)*16*dt-ds;f.y+=Math.cos(tt*f.v*.8+f.s*2)*13*dt;if(f.x<-10)f.x=W+8;if(f.x>W+10)f.x=-8;const a=.25+.75*Math.max(0,Math.sin(tt*1.7*f.v+f.s));const g=c.createRadialGradient(f.x,f.y,0,f.x,f.y,10);g.addColorStop(0,'rgba(255,236,150,'+a+')');g.addColorStop(.25,'rgba(255,214,110,'+a*.55+')');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(f.x-10,f.y-10,20,20)}
  if(dem&&(sao1-=dt)<0){sao1=R(9,18);bang()}
  if((ca-=dt)<0){ca=R(7,14);catung(R(W*.1,W*.9),R(n.y0+(n.y1-n.y0)*.35,n.y1-8))}}
 for(let i=B.length;i--;){const b=B[i];b.t+=dt;if(b.t>.9){B.splice(i,1);continue}const x=b.x-b.t*420,y=b.y+b.t*190,g=c.createLinearGradient(x,y,x+110,y-50);g.addColorStop(0,'rgba(255,248,220,'+(1-b.t/.9)+')');g.addColorStop(1,'rgba(255,248,220,0)');c.strokeStyle=g;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+110,y-50);c.stroke()}
 for(let i=VG.length;i--;){const v=VG[i];v.t+=dt;v.x-=ds;if(v.t>1.5){VG.splice(i,1);continue}if(v.t<0)continue;for(const o of[0,.28]){const t=v.t-o;if(t<0)continue;c.globalAlpha=Math.max(0,.8*(1-t/1.3));c.strokeStyle=dem?'#a9b2ea':'#ffffff';c.lineWidth=2;c.beginPath();c.ellipse(v.x,v.y,6+t*46,(6+t*46)*.3,0,0,7);c.stroke()}}
 c.globalAlpha=1;
 for(let i=P.length;i--;){const p=P[i];
  if(p.k==='hoa'){p.x-=ds*(p.w?1:p.z);
   if(p.w){p.w+=dt;p.x+=9*dt;if(p.w>5||!n){P.splice(i,1);continue}}
   else{const dx=p.x-mx,dy=p.y-my,q=dx*dx+dy*dy;if(q<9000){const f=(1-q/9000)*520*dt;p.vx+=dx/Math.sqrt(q+1)*f;p.vy+=dy/Math.sqrt(q+1)*f}
    p.f+=p.vf*dt;p.a+=p.va*dt;p.vx+=(Math.sin(p.f)*22+14+gio*p.z-p.vx)*1.6*dt;p.vy+=((38+p.z*26)-p.vy)*1.4*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    const day=n?n.y0+(n.y1-n.y0)*(.12+p.z*.75):H+20;if(p.y>day){if(n&&p.x>0&&p.x<W&&muc!=='tat'){p.w=.01;p.y=day;if(Math.random()<.5)vong(p.x,p.y)}else{P.splice(i,1);continue}}
    if(p.x>W+80||p.x<-160){P.splice(i,1);continue}}
   c.save();c.translate(p.x,p.y+(p.w?Math.sin(tt*2+p.a)*1.5:0));c.rotate(p.a);c.scale(1,p.w?.45:.35+.65*Math.abs(Math.cos(p.f)));c.globalAlpha=(p.w?Math.min(1,(5-p.w)/1.5):1)*(dem?.62:.95);c.fillStyle=p.c;const r=p.r;c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(-r*.2,-r*.95,r,-r*.12);c.quadraticCurveTo(r*.72,0,r,r*.12);c.quadraticCurveTo(-r*.2,r*.95,-r,0);c.fill();c.restore();continue}
  p.t+=dt;if(p.t>p.d){P.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt-ds;p.y+=p.vy*dt;const a=1-p.t/p.d;c.globalAlpha=a;
  if(p.k==='khoi'){c.fillStyle=dem?'#c9c3e6':'#fff';c.globalAlpha=a*.7;c.beginPath();c.arc(p.x,p.y,p.r*(1+p.t*2),0,7);c.fill()}
  else if(p.k==='giot'){c.fillStyle=dem?'#b7c0f2':'#e9fbff';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
  else if(p.k==='lua'){c.fillStyle='#ffdc8c';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
  else if(p.k==='tim'){c.fillStyle='#f0647f';tim(c,p.x,p.y,p.r)}
  else if(p.k==='sao'){c.fillStyle='#ffd45e';c.save();c.translate(p.x,p.y);c.rotate(p.t*5);c.beginPath();for(let j=0;j<10;j++){const q=j%2?p.r*.45:p.r,b=j*.628;c.lineTo(Math.cos(b)*q,Math.sin(b)*q)}c.fill();c.restore()}
  else if(p.k==='buom'){p.vx+=Math.sin(tt*4+p.a)*120*dt;p.vy+=Math.cos(tt*3+p.a)*60*dt-8*dt;const w=Math.abs(Math.sin(tt*14+p.a));c.globalAlpha=Math.min(1,a*2);c.save();c.translate(p.x,p.y);c.rotate(Math.sin(tt*2+p.a)*.4);c.fillStyle=p.c;for(const s of[-1,1]){c.beginPath();c.ellipse(s*p.r*.6*w,-p.r*.3,p.r*.7*w+.5,p.r*.75,0,0,7);c.ellipse(s*p.r*.5*w,p.r*.5,p.r*.5*w+.5,p.r*.5,0,0,7);c.fill()}c.fillStyle='#4a2f26';c.fillRect(-1,-p.r*.7,2,p.r*1.5);c.restore()}
  else if(p.k==='ca'){const q=Math.atan2(p.vy,p.vx);c.globalAlpha=1;c.save();c.translate(p.x,p.y);c.rotate(q);c.fillStyle=p.c;c.beginPath();c.ellipse(0,0,13,6,0,0,7);c.moveTo(-10,0);c.lineTo(-21,-8);c.lineTo(-19,8);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(7,-1.5,2,0,7);c.fill();c.restore()}}
 c.globalAlpha=1;
 if((pho&&muc!=='tat')||P.length||VG.length||B.length){raf=requestAnimationFrame(ve)}else{c.clearRect(0,0,W,H);ve.d=0}}
function catung(x,y){const s=Math.random()<.5?-1:1;vong(x,y);hat({k:'ca',x,y,vx:s*62,vy:-190,g:400,d:.93,c:pick(['#f0915a','#f6c453','#e2574c'])});vong(x+s*58,y,.9)}

/* ---- nối vào trang ---- */
function hit(e){const el=e.target.closest&&e.target.closest('[data-i]');if(el){const f=ACT[el.dataset.i];if(f){f(el);chay();return true}}
 if(!onpho()||e.target.closest('[data-h],button,a'))return false;const n=nuoc();
 if(n&&e.clientY>n.y0){S.plop();vong(e.clientX,e.clientY);vong(e.clientX,e.clientY,.25);if(Math.random()<.55)catung(e.clientX,e.clientY);else for(let i=0;i<8;i++)hat({k:'giot',x:e.clientX,y:e.clientY,vx:R(-60,60),vy:R(-170,-80),g:420,r:R(2,3.5),d:.8});return true}
 for(const[q,f]of TROI){const t=$('#bg '+q);if(!t||getComputedStyle(t.closest('g')).opacity==='0')continue;const r=t.getBoundingClientRect();if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom){f(t);chay();return true}}
 if(n&&e.clientY<n.y0-150*n.k){S.leaf();for(let i=0;i<9;i++)hoa(e.clientX+R(-26,26),e.clientY+R(-20,20));chay();return true}
 return false}
function init(){cv=document.createElement('canvas');cv.id='dong';cv.setAttribute('aria-hidden','true');document.body.append(cv);cx=cv.getContext('2d');co();addEventListener('resize',co);
 let px=null;addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;if(px!==null)gio=Math.max(-220,Math.min(220,gio+(e.clientX-px)*1.1));px=e.clientX;mx=e.clientX;my=e.clientY},{passive:true});
 addEventListener('pointerout',e=>{if(!e.relatedTarget){mx=my=-999;px=null}});document.addEventListener('visibilitychange',()=>{if(!document.hidden)chay()});
 $('#room').addEventListener('click',hit);
 const b=$('#roi'),vb=()=>{b.textContent='Cánh hoa rơi: '+TEN[muc]};b.onclick=()=>{muc={nhieu:'it',it:'tat',tat:'nhieu'}[muc];LS.set('pho-roi',muc);root.dataset.dong=muc;for(let i=P.length;i--;)if(P[i].nen&&(muc==='tat'||i%3))P.splice(i,1);vb();chay()};vb();
 /* trên phố thì canvas nằm sau chữ và nút; vào trong tiệm thì nằm trên trang */
 const cho=()=>{const w=onpho()?$('#pho'):document.body;if(cv.parentNode!==w)w.append(cv);if(onpho())chay()};new MutationObserver(cho).observe(document.body,{attributes:true,attributeFilter:['class']});cho();chay()}
return {init,hit,ACT}})();
