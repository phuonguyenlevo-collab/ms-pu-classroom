/* Động cơ nhìn từ trên xuống (đền mê cung + thung lũng quái thú): cần điều khiển ảo, phím mũi tên, máy quay đi theo, nhân vật bước thật */
(function(){
const {$}=AQ;
/* svg → canvas nét (1 lần), dùng lại */
const CA={};AQ.spr=function(key,inner,vb,w){if(CA[key])return CA[key];const [x,y,W,H]=vb,k=w/W;const o=CA[key]={w,h:H*k,ax:-x*k,ay:-y*k,ok:0};const im=new Image();const sc=2;im.onload=()=>{const c=document.createElement('canvas');c.width=Math.ceil(w*sc);c.height=Math.ceil(o.h*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);o.c=c;o.ok=1};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*sc}" height="${o.h*sc}" viewBox="${vb.join(' ')}">${inner}</svg>`);return o};
AQ.img=function(src,w){const k='i:'+src+w;if(CA[k])return CA[k];const o=CA[k]={w,h:w,ax:w/2,ay:w/2,ok:0};const im=new Image();im.onload=()=>{o.c=im;o.ok=1};im.src=(window.AQI&&AQI[src])||src;return o};
AQ.put=(g,s,x,y,k,flip,rot)=>{if(!s||!s.ok)return;k=k||1;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(flip?-k:k,k);g.drawImage(s.c,-s.ax,-s.ay,s.w,s.h);g.restore()};
let ver=0;AQ.heroSprites=function(h){const L=AQ.look(),k='h'+h+JSON.stringify(L),vb=[-h*.5,-h*1.12,h,h*1.2];const f=(n,leg,o)=>AQ.spr(k+n,CS.hero(0,0,h,leg,Object.assign({noshadow:1},o),L),vb,h);
 return{side:[f('a','',{l:'low',r:'low'}),f('b','run',{l:'fwd',r:'low'}),f('c','',{}),f('d','jump',{l:'low',r:'fwd'})],front:f('f','',{}),back:f('k','',{back:1})}};
/* vẽ nhân vật chính: đi ngang = 4 khung; đi lên/xuống = nhấc từng chân */
AQ.drawHero=function(g,H,x,y,dir,ph,moving,air){const h=H.front.w;g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x,y+2,h*.2,h*.06,0,0,7);g.fill();y-=(air||0);const bob=moving?Math.abs(Math.sin(ph))*h*.035:0;
 if(dir==='l'||dir==='r'){AQ.put(g,H.side[moving?(ph/(Math.PI/2)|0)%4:0],x,y-bob,1,dir==='l');return}
 const s=dir==='u'?H.back:H.front;if(!s.ok)return;if(!moving){AQ.put(g,s,x,y);return}
 const c=s.c,cut=.845,W=c.width,HH=c.height,lf=Math.sin(ph)>0;const top=HH*cut,dy=h*.045;
 g.drawImage(c,0,0,W,top,x-s.ax,y-s.ay-bob,s.w,s.h*cut);[[0,lf],[1,!lf]].forEach(([i,up])=>g.drawImage(c,W/2*i,top,W/2,HH-top,x-s.ax+s.w/2*i,y-s.ay+s.h*cut-(up?dy:0)-bob*.3,s.w/2,s.h*(1-cut)))};
/* thế giới: opt={w,h (ô), T cỡ ô, solid(cx,cy), draw(g,cam), tick(dt), hero:{x,y}, sp tốc độ ô/giây, tiles số ô nhìn thấy theo chiều ngang} */
AQ.World=function(stage,opt){const cv=document.createElement('canvas');cv.className='wd';stage.prepend(cv);const g=cv.getContext('2d');const W={cv,g,opt,hero:Object.assign({dir:'d',ph:0,moving:false},opt.hero),pause:0,T:opt.T||72,t:0};
 let vw=0,vh=0,dpr=1;const size=()=>{const r=stage.getBoundingClientRect();if(!r.width)return;vw=r.width;vh=r.height;dpr=Math.min(1.75,devicePixelRatio||1);cv.width=vw*dpr;cv.height=vh*dpr;W.z=Math.max(.55,Math.min(1.5,Math.max(vw/((opt.tiles||13)*W.T),vh/(8.2*W.T))))};size();const ro=new ResizeObserver(size);ro.observe(stage);
 const keys={},mv={x:0,y:0};let joy=null;W.joy=()=>joy;W.keys=keys;
 const kd=e=>{const k={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d'}[e.key];if(!k||/INPUT|TEXTAREA/.test(e.target.tagName))return;keys[k]=e.type==='keydown';if(e.key.startsWith('Arrow'))e.preventDefault()};addEventListener('keydown',kd);addEventListener('keyup',kd);
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{const[x,y]=pos(e);if(opt.tap&&opt.tap(W.toWorld(x,y),[x,y]))return;if(joy)return;joy={id:e.pointerId,x0:x,y0:y,x,y};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(joy&&joy.id===e.pointerId){[joy.x,joy.y]=pos(e)}});const up=e=>{if(joy&&joy.id===e.pointerId)joy=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 W.toWorld=(x,y)=>[(x/W.z+W.cx)/W.T,(y/W.z+W.cy)/W.T];
 const R=.27;const hit=(x,y)=>{const h=(a,b)=>opt.solid(Math.floor(a),Math.floor(b));return h(x-R,y-R*.6)||h(x+R,y-R*.6)||h(x-R,y+R*.5)||h(x+R,y+R*.5)};W.hit=hit;
 let run=true,last=performance.now(),stp=0;
 function tick(dt){W.t+=dt;const H=W.hero;let dx=0,dy=0;if(!W.pause&&!opt.nomove){if(keys.l)dx--;if(keys.r)dx++;if(keys.u)dy--;if(keys.d)dy++;if(joy){const a=joy.x-joy.x0,b=joy.y-joy.y0,d=Math.hypot(a,b);if(d>10){dx=a/d*Math.min(1,d/48);dy=b/d*Math.min(1,d/48)}}
   if(W.auto){[dx,dy]=W.auto(dx,dy)}const m=Math.hypot(dx,dy);H.moving=m>.12;if(m>1){dx/=m;dy/=m}const sp=(H.sp||opt.sp||3.4)*dt;
   if(H.moving){H.dir=Math.abs(dx)>=Math.abs(dy)*.9?(dx<0?'l':'r'):(dy<0?'u':'d');H.ph=(H.ph+dt*11)%(Math.PI*2);stp+=dt;if(stp>.29){stp=0;AQ.sfx('step')}const nx=H.x+dx*sp,ny=H.y+dy*sp;let mx=false,my=false;if(!hit(nx,H.y)){H.x=nx;mx=true}if(!hit(H.x,ny)){H.y=ny;my=true}
    /* lách vào hành lang hẹp */if(!mx&&Math.abs(dx)>.5&&Math.abs(dy)<.6){const c=Math.floor(H.y)+.5;if(!opt.solid(Math.floor(H.x+Math.sign(dx)*.7),Math.floor(H.y)))H.y+=Math.sign(c-H.y)*Math.min(Math.abs(c-H.y),sp)}if(!my&&Math.abs(dy)>.5&&Math.abs(dx)<.6){const c=Math.floor(H.x)+.5;if(!opt.solid(Math.floor(H.x),Math.floor(H.y+Math.sign(dy)*.7)))H.x+=Math.sign(c-H.x)*Math.min(Math.abs(c-H.x),sp)}}}else H.moving=!!H.force;
  if(!W.pause&&opt.tick)opt.tick(dt)}
 function draw(){const T=W.T,H=W.hero,z=W.z,sw=vw/z,sh=vh/z;const tx=opt.cam?opt.cam()[0]*T:H.x*T,ty=opt.cam?opt.cam()[1]*T:H.y*T-20;const pd=opt.cam?0:T*1.6;const cl=(v,s,m,p,q)=>m+p+q<s?(m-s)/2:Math.max(-p,Math.min(m-s+q,v));const cx=cl(tx-sw/2,sw,opt.w*T,pd,0),cy=cl(ty-sh/2,sh,opt.h*T,pd*.7,pd);W.cx=W.cx==null?cx:W.cx+(cx-W.cx)*.14;W.cy=W.cy==null?cy:W.cy+(cy-W.cy)*.14;
  g.setTransform(1,0,0,1,0,0);g.fillStyle=opt.bg||'#222';g.fillRect(0,0,cv.width,cv.height);g.setTransform(dpr*z,0,0,dpr*z,-W.cx*z*dpr,-W.cy*z*dpr);opt.draw(g,{x:W.cx,y:W.cy,w:sw,h:sh});
  g.setTransform(dpr,0,0,dpr,0,0);opt.over&&opt.over(g,vw,vh);if(!opt.nomove&&!W.pause){const b=joy||{x0:92,y0:vh-140,x:92,y:vh-140};const a=b.x-b.x0,c=b.y-b.y0,d=Math.hypot(a,c)||1,m=Math.min(d,46);g.globalAlpha=joy?.75:.45;g.fillStyle='rgba(255,247,224,.5)';g.strokeStyle='#1f1a17';g.lineWidth=4;g.beginPath();g.arc(b.x0,b.y0,56,0,7);g.fill();g.stroke();g.fillStyle='#ffc928';g.beginPath();g.arc(b.x0+a/d*m,b.y0+c/d*m,25,0,7);g.fill();g.stroke();g.globalAlpha=1}}
 function loop(t){if(!run)return;const dt=Math.min(.05,(t-last)/1000);last=t;if(!cv.isConnected){W.stop();return}tick(dt);draw();requestAnimationFrame(loop)}requestAnimationFrame(loop);
 W.step=(n,dt)=>{for(let i=0;i<n;i++)tick(dt||1/60);draw()};
 W.stop=()=>{run=false;ro.disconnect();removeEventListener('keydown',kd);removeEventListener('keyup',kd)};
 W.freeze=async f=>{W.pause++;joy=null;for(const k in keys)keys[k]=false;try{return await f()}finally{W.pause--}};return W};
/* tìm đường (BFS) trên lưới */
AQ.path=function(solid,w,h,a,b){const q=[a],pv=new Map(),k=(x,y)=>y*w+x;pv.set(k(...a),null);while(q.length){const c=q.shift();if(c[0]===b[0]&&c[1]===b[1]){const r=[];let x=c;while(x){r.push(x);x=pv.get(k(...x))}return r.reverse()}for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=c[0]+i,y=c[1]+j;if(x<0||y<0||x>=w||y>=h||solid(x,y)||pv.has(k(x,y)))continue;pv.set(k(x,y),c);q.push([x,y])}}return null};
})();
