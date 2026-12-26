/* Các map của game Săn mồi, vẽ bằng canvas. 2 kiểu săn: câu xuống sâu (ocean, grave, space) · bắn lên cao (forest, castle, farm).
   ocean + forest vẽ ở đây; 4 map còn lại ở maps.js (đăng ký vào SC.MAPS, dùng bộ vẽ SC.kit).
   SC.use(cảnh, danh sách học sinh) · SC.set({hunter,prey,...}) · SC.home/aim/catchIt/right/wrong = các đoạn hoạt hình (trả Promise).
   Toạ độ thế giới: mặt biển / mặt đất ở y=0, xuống sâu là y dương, lên cao là y âm. */
(function(){
const SC=window.SC={kind:'ocean',speed:1,MAPS:{}},MP=()=>SC.MAPS[SC.kind],DN=()=>!!MP().down,cv=document.getElementById('cv'),g=cv.getContext('2d');
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.random()*a.length|0],rr=(a,b)=>a+Math.random()*(b-a);
const io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,out=t=>1-Math.pow(1-t,3),inn=t=>t*t;SC.ease={io,out,inn};
let W=0,H=0,D=1,T=0,last=0,K=[],tw=[],parts=[],flash=0,shake=0,nextFlash=6;
const cam={x:0,y:-120,z:1,ax:.5,ay:.5},to={x:0,y:-120,z:1,ax:.5,ay:.5};let camK=3;
const S={hunter:null,prey:null,mode:'idle',hf:'ok',line:null,light:null,pose:null,fire:.25,eat:null,shot:null,gun:0,cone:0,back:0};SC.S=S;
let Z={};/* thông số cảnh: đáy / ngọn, vị trí từng bạn */

/* ---------- tiện ích vẽ ---------- */
const glows={};function glow(c){if(!glows[c]){const q=document.createElement('canvas');q.width=q.height=128;const x=q.getContext('2d'),r=x.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,`rgba(${c},.95)`);r.addColorStop(.35,`rgba(${c},.35)`);r.addColorStop(1,`rgba(${c},0)`);x.fillStyle=r;x.fillRect(0,0,128,128);glows[c]=q}return glows[c]}
const lit=(x,y,r,c,a)=>{g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(glow(c),x-r,y-r,r*2,r*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
const puff=(()=>{const q=document.createElement('canvas');q.width=512;q.height=160;const x=q.getContext('2d');for(let i=0;i<26;i++){const X=60+Math.random()*392,Y=60+Math.random()*50,R=30+Math.random()*48,r=x.createRadialGradient(X,Y,0,X,Y,R);r.addColorStop(0,'rgba(255,255,255,.16)');r.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(X-R,Y-R,R*2,R*2)}return q})();
const tint={};const fogOf=c=>{if(!tint[c]){const q=document.createElement('canvas');q.width=512;q.height=160;const x=q.getContext('2d');x.drawImage(puff,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,512,160);tint[c]=q}return tint[c]};
const fog=(y,w,h,c,a,v,n)=>{g.globalAlpha=a;const q=fogOf(c),span=w*n*.7;for(let i=0;i<n;i++){let x=((i*w*.7+T*v)%span+span)%span-span/2;g.drawImage(q,x+cam.x*.3-w/2,y+sin(T*.2+i)*14,w,h)}g.globalAlpha=1};
const img=(c,x,y,w,o)=>{if(!c)return;o=o||{};const h=w*c.height/c.width;g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.scale(o.sx||1,o.sy||1);if(o.a!=null)g.globalAlpha=o.a;g.drawImage(c,-w*(o.px==null?.5:o.px),-h*(o.py==null?.5:o.py),w,h);g.restore()};
const base=()=>{const s=H/900*cam.z;return s};
function world(px,py){const s=base(),k=px==null?1:px,q=py==null?k:py;g.setTransform(D*s,0,0,D*s,D*(W*cam.ax-cam.x*k*s),D*(H*cam.ay-cam.y*q*s))}
const view=()=>{const s=base();return{l:cam.x-W*cam.ax/s,r:cam.x+W*(1-cam.ax)/s,t:cam.y-H*cam.ay/s,b:cam.y+H*(1-cam.ay)/s}};
const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const seeded=n=>{let s=n;return()=>(s=(s*16807)%2147483647)/2147483647};
SC.toScreen=(x,y)=>{const s=base();return[W*cam.ax+(x-cam.x)*s,H*cam.ay+(y-cam.y)*s]};

/* ---------- hẹn giờ hoạt hình ---------- */
const run=(ms,f,e)=>new Promise(r=>tw.push({t:0,ms:ms/SC.speed,f,e:e||io,r}));SC.run=run;SC.wait=ms=>run(ms,()=>{});
const look=(o,k)=>{Object.assign(to,o);if(k)camK=k};
const emit=(n,f)=>{for(let i=0;i<n;i++){const p=f(i);p.l=p.l||1;p.L=p.l;parts.push(p)}if(parts.length>420)parts.splice(0,parts.length-420)};
SC.shake=v=>{shake=v};

/* ---------- vị trí học sinh ---------- */
SC.use=(kind,kids)=>{const sw=kind!==SC.kind;SC.kind=kind;K=kids;const n=K.length,c=n<=6?3:n<=15?4:5,rows=Math.ceil(n/c),sp=c===5?290:c===4?340:400,oc=DN(),R=seeded(77),ord=K.slice().sort((a,b)=>a.id<b.id?-1:1);
 ord.forEach((k,i)=>{const r=i/c|0,m=Math.min(c,n-r*c),q=i%c;k.hx=(q-(m-1)/2)*sp+(r%2?sp*.2:-sp*.2)+(R()-.5)*50;k.hy=oc?560+r*270+(R()-.5)*70+(q%2)*56:-(760+r*300+(R()-.5)*50+(q%2)*70);k.ph=R()*6;k.i=i;if(k.x==null||sw||k.kind!==kind){k.x=k.hx;k.y=k.hy}k.kind=kind;k.dir=k.dir||1;spr(k,'wow')});
 Z={n:rows,end:oc?560+rows*270+520:-(760+rows*300+460)};Z.eye=Z.end-(oc?300:-260);if(sw){parts=[];snap()}};
const colOf=k=>{const c=(MP().cols||(DN()?ART.FC:ART.BC))[k.i%8];return k.ghost?ART.mix(c,'#e4f5ff',.66):c};
const spr=(k,f,roast)=>ART.get(`${MP().cr}-${k.id}-${f}${roast?'-r':''}${k.ghost?'-g':''}`,()=>ART[MP().cr](k.look,colOf(k),k.i%(DN()?5:3),f,roast),DN()?480:400);
const hun=f=>S.hunter&&(S.hunter.ghost?gho(S.hunter,f):ART.get(`hun-${S.hunter.id}-${f}`,()=>ART.hunter(S.hunter.look,f),320));
const gho=(k,f)=>ART.get(`ghost-${k.id}-${f}-${k.ghost}`,()=>ART.ghost(k.look,f,k.ghost),320);
SC.preload=k=>{if(k)['sad','laugh'].forEach(f=>spr(k,f));if(k&&DN())spr(k,'sad',1);['ok','laugh','sad','wow'].forEach(hun)};
SC.set=o=>Object.assign(S,o);

/* ================= VẼ ================= */
function tag(k,x,y,z,on){const t=k.n,c=String(k.coins),ghost=k.out;g.font=`800 ${26*z}px "Be Vietnam Pro",sans-serif`;const a=g.measureText(t).width,b=ghost?0:g.measureText(c).width+30*z,w=a+b+26*z,h=38*z;g.globalAlpha=ghost?.45:1;g.fillStyle=on?'#ffd23f':'#f6ecd2';g.strokeStyle='#14110f';g.lineWidth=4*z;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,11*z);g.fill();g.stroke();g.fillStyle='#14110f';g.textBaseline='middle';g.fillText(t,x-w/2+10*z,y+2*z);if(!ghost){const r=ART.get('ruby',()=>ART.ruby,60);r&&g.drawImage(r,x-w/2+a+15*z,y-11*z,22*z,22*z);g.fillText(c,x-w/2+a+40*z,y+2*z)}g.globalAlpha=1}
const tags=d=>K.forEach(k=>{if(k.tg&&k!==S.hunter&&!(k===S.prey&&S.pose))tag(k,k.x,k.y+d,.92,k.lit);k.tg=0});
function drawFish(k,x,y,z,o){o=o||{};const c=spr(k,o.f||'wow',o.roast);if(!c)return;const fi=MP().cr==='fish',w=(fi?270:214)*z,wv=sin(T*(o.fast?16:3.2)+k.ph);g.save();g.translate(x,y);if(o.r)g.rotate(o.r);const col=colOf(k),tl=fi&&ART.get('tail-'+col+(o.roast?'r':''),()=>ART.tail(o.roast?'#7a3f1a':col),120);g.globalAlpha=o.a==null?1:o.a;
 if(tl){g.save();g.translate(w*.33,w*.01);g.scale(.78+.22*wv,1);g.drawImage(tl,0,-w*.21,w*.26,w*.43);g.restore()}
 g.scale(1+wv*.012,1-wv*.012);g.drawImage(c,-w/2,fi?-w*.36:-w*c.height/c.width*.52,w,w*c.height/c.width);g.restore()}
function drawBird(k,x,y,z,o){o=o||{};const c=spr(k,o.f||'wow');if(!c)return;const w=200*z,col=colOf(k),bt=MP().cr==='bat',wg=ART.get((bt?'bw-':'wing-')+col,()=>(bt?ART.batWing:ART.wing)(col),200),fl=o.flap?sin(T*22)*.9:-.95+sin(T*1.6+k.ph)*.05;g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.globalAlpha=o.a==null?1:o.a;
 if(wg)[1,-1].forEach(m=>{g.save();g.scale(m,1);g.translate(w*.3,-w*.08);g.rotate(o.flap?-fl*.7:1.15+fl*.04);g.drawImage(wg,-w*.05,-w*.1,w*.72,w*.64);g.restore()});
 g.scale(1+sin(T*2+k.ph)*.01,1);g.drawImage(c,-w/2,-w*.52,w,w*c.height/c.width);g.restore()}
function flames(x,y,s,a){for(let i=0;i<14;i++){const p=(T*1.5+i*.293)%1,X=x+((i*5)%14-6.5)*8*s*(1-p*.6)+sin(T*7+i)*5,Y=y-p*78*s;g.globalAlpha=a*(1-p);g.fillStyle=p<.35?'#fff0a0':p<.65?'#ffb02e':'#e8502a';const r=(1-p)*23*s+3;g.beginPath();g.moveTo(X,Y-r*1.9);g.quadraticCurveTo(X+r*1.15,Y-r*.2,X,Y+r);g.quadraticCurveTo(X-r*1.15,Y-r*.2,X,Y-r*1.9);g.fill()}g.globalAlpha=1;lit(x,y-20*s,210*s,'255,140,40',.5*a+.08*sin(T*13))}
function drawParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;if(p.l<=0){parts.splice(i,1);continue}p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a=(p.a||0)+(p.s||0)*dt;const q=clamp(p.l/p.L,0,1);g.globalAlpha=q*(p.o||1);g.fillStyle=p.c;
 if(p.k==='f'){g.save();g.translate(p.x,p.y);g.rotate(p.a);g.beginPath();g.ellipse(0,0,p.r,p.r*.34,0,0,TAU);g.fill();g.restore()}else if(p.k==='o'){g.strokeStyle=p.c;g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.stroke()}else if(p.k==='s'){g.beginPath();g.arc(p.x,p.y,p.r*(1.8-q),0,TAU);g.fill()}else{g.beginPath();g.arc(p.x,p.y,p.r*(.4+.6*q),0,TAU);g.fill()}}g.globalAlpha=1}
const splash=(x,y,n)=>emit(n,()=>({x:x+rr(-60,60),y,vx:rr(-190,190),vy:rr(-560,-140),g:1100,r:rr(4,13),c:pick(MP().sp||['#bfe9e4','#7fc4c2','#e9fffb']),l:rr(.6,1.2)}));
const bubbles=(x,y,n)=>emit(n,()=>({k:MP().bub?0:'o',x:x+rr(-40,40),y:y+rr(-20,20),vx:rr(-20,20),vy:rr(-150,-50),r:rr(3,11),c:MP().bub||'#9fe0dc',l:rr(.8,2)}));

/* ---------- BIỂN ---------- */
const flakes=Array.from({length:90},()=>[Math.random(),Math.random(),rr(1,3.4),rr(.2,1)]);
const stars=Array.from({length:110},()=>[rr(-1300,1300),rr(-900,-90),rr(1,2.6),rr(0,6)]);
const wave=(x,i)=>sin(x*.0085+T*(.9+i*.18)+i*2)*11+sin(x*.019-T*(1.2+i*.1)+i)*5;
function band(i,y,c,b,v){g.fillStyle=c;g.beginPath();g.moveTo(v.l-20,b);for(let x=v.l-20;x<=v.r+24;x+=22)g.lineTo(x,y+wave(x,i));g.lineTo(v.r+24,b);g.closePath();g.fill()}
function sky(v,c,cc){const q=g.createLinearGradient(0,-920,0,0);c.forEach((x,i)=>q.addColorStop(cc[i],x));g.fillStyle=q;g.fillRect(v.l-10,v.t-10,v.r-v.l+20,Math.max(0,Math.min(0,v.b)-v.t+20))}
function moon(x,y,r,c){lit(x,y,r*3.1,c,.42);g.fillStyle='#f2efc8';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='rgba(120,130,96,.34)';[[-.36,-.24,.2],[.34,-.3,.15],[-.02,.02,.09],[.48,.22,.12],[-.55,.3,.1]].forEach(([a,b,q])=>{g.beginPath();g.ellipse(x+a*r,y+b*r,q*r,q*r*1.15,0,0,TAU);g.fill()});g.strokeStyle='rgba(120,130,96,.3)';g.lineWidth=r*.055;g.lineCap='round';g.beginPath();g.arc(x-.02*r,y+.22*r,r*.44,.25,Math.PI-.25);g.stroke();for(let i=0;i<5;i++){const a=.55+i*.5;g.beginPath();g.moveTo(x-.02*r+cos(a)*r*.38,y+.22*r+sin(a)*r*.38);g.lineTo(x-.02*r+cos(a)*r*.5,y+.22*r+sin(a)*r*.5);g.stroke()}}
function boatPos(){const m=MP().bob,b=sin(T*1.1)*7*m;return{y:b,r:sin(T*.8)*.018*m+S.back}}
const tip=()=>{const b=boatPos();return[-352,-338+b.y+(S.bend||0)*70]};
SC.MAPS.ocean={down:1,cr:'fish',bob:1,item:'bait',top(v){sky(v,['#04060f','#0b1a2e','#1d3f47','#3f6a5e'],[0,.45,.82,1]);stars.forEach(([x,y,r,p])=>{g.globalAlpha=.35+.4*sin(T*1.3+p);g.fillStyle='#dff5e6';g.fillRect(x+cam.x*.8,y,r,r)});g.globalAlpha=1;
  moon(-90+cam.x*.9,-420+(cam.y+120)*.5,150,'190,215,150');
  /* tàu ma + ngọn hải đăng ở chân trời */
  const gx=620-((T*7)%1900);g.save();g.translate(gx,2+sin(T*.6)*4);g.scale(.9,.9);poly([[-110,-20],[-86,0],[84,0],[118,-34],[70,-24],[-70,-24]],'#0c1a22');g.strokeStyle='#0c1a22';g.lineWidth=5;[[-50,130],[10,168],[62,120]].forEach(([x,h])=>{g.beginPath();g.moveTo(x,-20);g.lineTo(x,-h);g.stroke()});poly([[-88,-52],[-20,-58],[-14,-116],[-50,-108],[-82,-118]],'#132833');poly([[-24,-54],[44,-50],[40,-90],[46,-150],[6,-140],[-20,-152]],'#132833');poly([[38,-50],[96,-56],[90,-108],[62,-100],[40,-110]],'#132833');[-54,-20,14,48].forEach((x,i)=>{g.fillStyle='#a8ff8a';g.globalAlpha=.5+.4*sin(T*2+i*2);g.fillRect(x,-16,9,7)});g.globalAlpha=1;g.restore();
  const lx=820+cam.x*.25,a=T*.5,bw=cos(a);poly([[lx-150,6],[lx-96,-46],[lx-40,-64],[lx+30,-58],[lx+88,-22],[lx+130,6]],'#0b161d');poly([[lx-20,-58],[lx-13,-190],[lx+13,-190],[lx+20,-58]],'#16282f');g.fillStyle='#0b161d';g.fillRect(lx-18,-200,36,12);g.fillStyle='#ffe9a0';g.fillRect(lx-9,-220,18,20);poly([[lx-16,-220],[lx,-240],[lx+16,-220]],'#0b161d');
  g.save();g.globalCompositeOperation='lighter';const q=g.createLinearGradient(lx,0,lx+bw*1100,0);q.addColorStop(0,'rgba(255,236,160,.32)');q.addColorStop(1,'rgba(255,236,160,0)');g.fillStyle=q;g.beginPath();g.moveTo(lx,-214);g.lineTo(lx+bw*1100,-214-150*Math.abs(bw)-30);g.lineTo(lx+bw*1100,-214+130*Math.abs(bw)+30);g.fill();g.restore();lit(lx,-210,70,'255,236,160',.7);
  fog(-230,900,230,'#9fc7b4',.32,16,5);band(0,-16,'#1b444a',60,v);band(1,-6,'#17393f',60,v)},
deep(v){const e=Z.end+300,q=g.createLinearGradient(0,0,0,e);q.addColorStop(0,'#155258');q.addColorStop(.09,'#0e3a46');q.addColorStop(.3,'#082432');q.addColorStop(.65,'#040f1b');q.addColorStop(1,'#010308');g.fillStyle=q;g.beginPath();g.moveTo(v.l-20,Math.max(v.b,0)+20);for(let x=v.l-20;x<=v.r+24;x+=22)g.lineTo(x,(v.t>40?v.t-20:4+wave(x,2)));g.lineTo(v.r+24,Math.max(v.b,0)+20);g.fill();
  if(v.t<900){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=-760+i*300+sin(T*.25+i)*60,al=.05+.03*sin(T*.7+i*2),q2=g.createLinearGradient(0,0,0,860);q2.addColorStop(0,`rgba(170,240,210,${al})`);q2.addColorStop(1,'rgba(170,240,210,0)');g.fillStyle=q2;g.beginPath();g.moveTo(x,10);g.lineTo(x+70,10);g.lineTo(x+230,860);g.lineTo(x-40,860);g.fill()}g.restore()}
  /* xác tàu đắm + xúc tu + con mắt dưới đáy */
  const dy=Z.end;if(v.b>dy-900){g.fillStyle='#02070e';for(let k=-3;k<4;k++){const X=k*250+90,a=sin(T*.5+k)*60;g.beginPath();g.moveTo(X-60,dy+200);g.bezierCurveTo(X-40,dy-100,X-90+a,dy-240,X+a*1.6,dy-430-(k%2)*120);g.bezierCurveTo(X-30+a,dy-220,X+50,dy-100,X+70,dy+200);g.fill()}
   const X=60,Y=Z.eye,op=clamp((v.b-(Y-140))/260,0,1)*(sin(T*.45)>-.93?1:.08);lit(X,Y,420,'150,220,60',.32*op);g.fillStyle='#02070e';g.beginPath();g.ellipse(X,Y+40,420,250,0,0,TAU);g.fill();g.save();g.beginPath();g.moveTo(X-190,Y);g.quadraticCurveTo(X,Y-150*op,X+190,Y);g.quadraticCurveTo(X,Y+130*op,X-190,Y);g.clip();g.fillStyle='#c9e25a';g.fillRect(X-200,Y-160,400,320);const L=S.line||[0,0],an=Math.atan2(L[1]-Y,L[0]-X),ex=X+cos(an)*60,ey=Y+sin(an)*26;g.fillStyle='#7d9a1e';g.beginPath();g.arc(ex,ey,74,0,TAU);g.fill();g.fillStyle='#050805';g.beginPath();g.ellipse(ex,ey,17,68,0,0,TAU);g.fill();g.restore()}
  /* bóng quái vật bơi ngang */
  {const y=Z.end*.55,x=((T*46)%3600)-1800;g.globalAlpha=.5;g.fillStyle='#020a12';g.beginPath();g.moveTo(x+520,y);g.bezierCurveTo(x+380,y-150,x-60,y-150+sin(T)*20,x-420,y-20);g.lineTo(x-620,y-130);g.lineTo(x-570,y+10);g.lineTo(x-640,y+120);g.lineTo(x-420,y+30);g.bezierCurveTo(x-60,y+140,x+360,y+130,x+520,y);g.fill();g.globalAlpha=1;lit(x+380,y-22,26,'255,90,70',.9)}
  g.fillStyle='#cfe9e4';flakes.forEach(([a,b,r,o])=>{const x=v.l+((a*2200+T*9*o)%2200),y=v.t+((b*1300-cam.y*.35*o+T*14*o)%1300+1300)%1300;if(y>20){g.globalAlpha=.28*o;g.fillRect(x,y,r,r)}});g.globalAlpha=1},
front(v){g.globalAlpha=.86;band(2,16,'#1a5358',70,v);g.globalAlpha=.55;band(3,30,'#0f3f47',120,v);g.globalAlpha=1;fog(-70,820,170,'#b9dcc9',.34,-22,5)}};
function down(dt){const v=view(),m=MP(),fi=m.cr==='fish';world(1);if(v.t<30)m.top(v);
 if(v.b>-20){m.deep(v);
  if(S.light)lit(S.light[0],S.light[1],430,'150,235,150',.55);else if(S.line&&S.line[1]>0)lit(S.line[0],S.line[1],360,'150,235,150',.5);
  K.forEach(k=>{if(k===S.hunter||(k===S.prey&&S.pose))return;const w=clamp(T-(k.scare||-9),0,9);k.x=lerp(k.x,k.hx+sin(T*.5+k.ph)*46+(w<1?sin(w*3.14)*70*k.sd:0),.06);k.y=lerp(k.y,k.hy+sin(T*.9+k.ph*2)*16,.06);if(k.y<v.t-160||k.y>v.b+160)return;const p=S.light||S.line,d=p?Math.hypot(k.x-p[0],k.y-p[1]):999,n=clamp(1-d/620,0,1),lo=k.ghost?.6:fi?.62:.93,a=k.out?.28:lo+(1-lo)*Math.max(n,k.lit?1:0);if(k.lit)lit(k.x,k.y,230,'255,225,120',.55);if(k.ghost&&!k.out)lit(k.x,k.y,190,'170,220,255',.3);if(m.nest)m.nest(k,k.x,k.y);drawFish(k,k.x,k.y,.82,{a,fast:w<1,f:'wow',r:sin(T*.9+k.ph)*.05});k.tg=1});tags(-116)}
 const b=boatPos();
 if(v.t<120){g.save();g.translate(0,b.y);g.rotate(b.r);img(ART.get('bb-'+SC.kind,m.back||ART.boatBack,900),0,-84,640,{});const hx=-60,gb=S.hunter&&S.hunter.ghost?sin(T*2.2)*9-8:0;
  if(S.hunter){const c=hun(S.hf);if(gb)lit(hx,-160,190,'170,220,255',.4);img(c,hx,-112+gb+(S.hf==='laugh'?-Math.abs(sin(T*9))*9:0),150,{r:sin(T*1.1)*.02})}
  img(ART.get('b-'+SC.kind,m.hull||ART.boat,1000),0,-46,640);
  g.restore();
  /* cần câu */const[tx,ty]=tip();g.lineCap='round';[['#14110f',13],['#a8773f',7]].forEach(([c,w])=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-104,-46+b.y);g.quadraticCurveTo(-215,-330+b.y,tx,ty);g.stroke()});
  /* đèn */lit(-309,-128+b.y,150,'255,200,110',.75+.08*sin(T*9));g.fillStyle='#14110f';g.fillRect(-321,-150+b.y,24,6);g.fillStyle='#ffe9a0';g.beginPath();g.roundRect(-319,-144+b.y,20,28,6);g.fill();g.strokeStyle='#14110f';g.lineWidth=4;g.stroke();
  flames(186,-134+b.y,.55+S.fire*.9,.5+S.fire*.5);
  if(S.hunter)tag(S.hunter,-60,-262+b.y,1,1)}
 if(S.line){const[tx,ty]=tip(),[x,y]=S.line;g.strokeStyle='rgba(240,250,235,.75)';g.lineWidth=2.6;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(lerp(tx,x,.5)+sin(T*2)*8,lerp(ty,y,.6),x,y-20);g.stroke();
  if(!S.pose||S.pose.hook){g.strokeStyle='#14110f';g.lineWidth=9;const hk=()=>{g.beginPath();g.moveTo(x,y-22);g.lineTo(x,y+4);g.arc(x-11,y+4,11,0,Math.PI*.95);g.stroke()};hk();g.strokeStyle='#dfe6ea';g.lineWidth=4.5;hk()}
  if(!S.pose&&S.bait!=null){img(ART.get(m.item+S.bait,()=>ART.icon(m.item,S.bait),160),x-4,y+34,58,{r:sin(T*3)*.2})}}
 if(S.pose)pose(dt);
 drawParts(dt);if(v.t<90&&v.b>-40)m.front(v);rise()}
/* hồn ma của bạn vừa bị ăn: bay lên rồi lơ lửng chờ tới lượt săn */
function rise(){const q=S.rise;if(!q)return;const c=gho(q.k,'laugh');lit(q.x,q.y-20,210*q.z,'170,220,255',.5*q.a);img(c,q.x+sin(T*1.7)*14,q.y+sin(T*2.3)*12,150*q.z,{a:q.a*.94,r:sin(T*1.4)*.07});if(q.tag)tag(q.k,q.x+sin(T*1.7)*14,q.y-150,1,1)}
function pose(dt){const p=S.pose,k=S.prey;if(!k)return;if(p.kind==='bones')img(ART.get('bones-'+(MP().cr==='fish'),MP().cr==='fish'?ART.bones:ART.bones2,400),p.x,p.y,220*p.z,{r:p.r});else if(p.kind==='bird')drawBird(k,p.x,p.y,p.z,{f:p.f,flap:p.flap,r:p.r});else if(p.kind==='roast')img(ART.get('rb',ART.roastBird,400),p.x,p.y,190*p.z,{r:p.r});else if(p.kind==='drum')img(ART.get('dr',ART.drum,200),p.x,p.y,100*p.z,{r:p.r});
 else drawFish(k,p.x,p.y,p.z,{f:p.f,r:p.r+(p.hook?sin(T*2.4)*.1:0),roast:p.roast,fast:p.fast});if(p.tag)tag(k,p.x,p.y-(p.kind==='bird'?140:MP().cr==='fish'?132:146)*p.z,1.1,1)}

/* ---------- RỪNG ---------- */
const TR=(()=>{const R=seeded(9);return[[-820,150,'#0a1712'],[-430,96,'#0d1d17'],[330,110,'#0d1d17'],[760,160,'#0a1712'],[1120,130,'#0a1712']].map(t=>({x:t[0],w:t[1],c:t[2],b:Array.from({length:14},(_,i)=>[-420-i*300-R()*90,R()<.5?-1:1,160+R()*200])}))})();
SC.MAPS.forest={cr:'bird',item:'ammo',back(v){const q=g.createLinearGradient(0,Z.end-300,0,0);['#070512','#1a1236','#33285a','#4a4a6e','#5d7a72'].forEach((c,i)=>q.addColorStop(i/4,c));g.fillStyle=q;g.fillRect(v.l-10,v.t-10,v.r-v.l+20,v.b-v.t+20);
 stars.forEach(([x,y,r,p],i)=>{g.globalAlpha=.3+.4*sin(T*1.3+p);g.fillStyle='#fff0d0';g.fillRect(x+cam.x*.8,cam.y+y*.9+400-(cam.y*.2+i*37)%80,r,r)});g.globalAlpha=1;
 moon(-190+cam.x*.88,cam.y*.86-250,170,'235,190,120');
 /* rừng xa */[[.55,'#2b2f4d',46,190],[.32,'#1c2338',62,250]].forEach(([p,c,w,gap],j)=>{g.fillStyle=c;for(let i=-8;i<10;i++){const x=i*gap+j*80+cam.x*p;if(x<v.l-150||x>v.r+150)continue;g.beginPath();g.moveTo(x-w,30);g.quadraticCurveTo(x-w*.25,-500,x-w*.42,Z.end-400);g.lineTo(x+w*.36,Z.end-400);g.quadraticCurveTo(x+w*.2,-500,x+w,30);g.fill();for(let b=1;b<12;b++){const y=-b*330-((i*97+b*53)%200+200)%200,m=(i+b)%2?1:-1;g.beginPath();g.moveTo(x,y+18);g.quadraticCurveTo(x+m*70,y-10,x+m*130,y-90);g.quadraticCurveTo(x+m*60,y-30,x,y-14);g.fill()}}});
 fog(cam.y-60,1000,330,'#b9a8d8',.17,14,5);
 /* cây gần + mắt trong bóng tối */
 TR.forEach((t,i)=>{if(t.x+t.w<v.l-380||t.x-t.w>v.r+380)return;g.fillStyle=t.c;g.beginPath();g.moveTo(t.x-t.w*1.1,20);g.bezierCurveTo(t.x-t.w*.4,-200,t.x-t.w*.62,-600,t.x-t.w*.42,Z.end-500);g.lineTo(t.x+t.w*.42,Z.end-500);g.bezierCurveTo(t.x+t.w*.6,-600,t.x+t.w*.36,-200,t.x+t.w*1.15,20);g.fill();t.b.forEach(([y,m,l],n)=>{g.beginPath();g.moveTo(t.x+m*t.w*.2,y+34);g.quadraticCurveTo(t.x+m*l*.6,y+6,t.x+m*l,y-70);g.quadraticCurveTo(t.x+m*l*.8,y-30,t.x+m*l*1.35,y-20);g.quadraticCurveTo(t.x+m*l*.6,y-26,t.x+m*t.w*.2,y-26);g.fill();if(n%3===i%3){const o=sin(T*.8+n*2+i)>-.6?1:.05;g.fillStyle=n%2?'#ff7a4d':'#c9ff6a';[-15,15].forEach(d=>{g.beginPath();g.ellipse(t.x+d,y+120,8,10*o,0,0,TAU);g.fill()});g.fillStyle=t.c}})});
 /* mạng nhện + nhện */[[-560,-560],[560,-980],[-200,-1500]].forEach(([x,y],i)=>{const d=120+sin(T*.7+i)*46;g.strokeStyle='rgba(230,225,245,.4)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+d);g.stroke();g.fillStyle='#0a0810';g.beginPath();g.arc(x,y+d+15,17,0,TAU);g.fill();g.strokeStyle='#0a0810';g.lineWidth=4;for(let s=-1;s<2;s+=2)for(let k=0;k<4;k++){g.beginPath();g.moveTo(x,y+d+12);g.quadraticCurveTo(x+s*28,y+d-8+k*10,x+s*34,y+d+10+k*12);g.stroke()}g.fillStyle='#ff5d4d';g.fillRect(x-7,y+d+13,4,5);g.fillRect(x+4,y+d+13,4,5)});},
perch(k,bx,by){/* cành cây riêng cho từng bạn */g.fillStyle='#120f1c';g.beginPath();const m=k.i%2?1:-1;g.moveTo(bx-m*120,by-10);g.quadraticCurveTo(bx,by-8,bx+m*150,by+2);g.quadraticCurveTo(bx+m*330,by+26,bx+m*560,by+120);g.quadraticCurveTo(bx+m*300,by+50,bx+m*110,by+20);g.quadraticCurveTo(bx,by+10,bx-m*120,by-10);g.fill();},
ground(v){/* mặt đất */const G=['#101a16','#17261c'];G.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(v.l-10,v.b+20);for(let x=v.l-10;x<v.r+30;x+=40)g.lineTo(x,-26+i*30+sin(x*.006+i*2)*16);g.lineTo(v.r+30,v.b+20);g.fill()});
  [[-600,-14,1],[-500,4,.8],[470,-2,.9],[600,-16,1.1]].forEach(([x,y,s],i)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#4c5566';g.strokeStyle='#14110f';g.lineWidth=5;g.beginPath();g.moveTo(-38,10);g.lineTo(-38,-60);g.quadraticCurveTo(-38,-102,0,-102);g.quadraticCurveTo(38,-102,38,-60);g.lineTo(38,10);g.closePath();g.fill();g.stroke();g.fillStyle='#14110f';g.font='800 24px "Grenze Gotisch",serif';g.textAlign='center';g.fillText(['R.I.P','OOPS','BOO','R.I.P'][i],0,-50);g.textAlign='left';g.restore()});},
front(v){fog(Math.max(cam.y+300,-10),900,240,'#cdbfe6',.26,-20,5);  /* dơi */for(let i=0;i<6;i++){const x=v.l+((T*(70+i*22)+i*420)%(v.r-v.l+300))-100,y=cam.y-330+i*88+sin(T*2+i)*40,f=sin(T*12+i*2);g.fillStyle='#07050d';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-16,y-18*f,x-38,y-10*f);g.quadraticCurveTo(x-22,y+3,x,y+9);g.quadraticCurveTo(x+22,y+3,x+38,y-10*f);g.quadraticCurveTo(x+16,y-18*f,x,y);g.fill()}}};
function up(dt){const v=view(),m=MP();world(1);m.back(v);
 if(S.light)lit(S.light[0],S.light[1],400,'190,255,130',.5);
 K.forEach(k=>{if(k===S.hunter)return;const bx=k.hx,by=k.hy+108;if(by<v.t-160||by>v.b+300)return;m.perch(k,bx,by);
  if(k===S.prey&&S.pose)return;const w=clamp(T-(k.scare||-9),0,9),j=w<.6?Math.abs(sin(w*5.2))*34:0;k.x=k.hx;k.y=k.hy;const p=S.light,d=p?Math.hypot(k.x-p[0],k.y-p[1]):999,n=clamp(1-d/560,0,1);if(k.lit)lit(k.x,k.y,220,'255,225,120',.55);if(k.ghost&&!k.out)lit(k.x,k.y,180,'170,220,255',.3);drawBird(k,k.x,k.y-j,.86,{a:k.out?.3:k.ghost&&!k.lit?.66:m.cr==='bird'?.72+.28*Math.max(n,k.lit?1:0):1,flap:w<.6});k.tg=1});
 if(S.cone>0&&S.prey){const x=S.prey.hx,y=S.prey.hy;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=S.cone*.4;const q3=g.createLinearGradient(0,y+800,0,y-160);q3.addColorStop(0,'rgba(255,230,140,.85)');q3.addColorStop(1,'rgba(255,230,140,.12)');g.fillStyle=q3;g.beginPath();g.moveTo(x-10-90,y+800);g.lineTo(x-190,y-150);g.quadraticCurveTo(x,y-230,x+190,y-150);g.lineTo(x-70,y+800);g.fill();g.restore()}
 if(v.b>-420){m.ground(v);
  flames(215,-20,.5+S.fire*.8,.55+S.fire*.45);img(ART.get('lg',ART.logs,300),215,-40,210);
  if(S.hunter){const gb=S.hunter.ghost?sin(T*2.2)*9-14:0;if(gb)lit(-250,-150,200,'170,220,255',.4);img(hun(S.hf),-250,-108+gb+(S.hf==='laugh'?-Math.abs(sin(T*9))*9:0),158);tag(S.hunter,-250,-270,1,1)}
  img(ART.get('cn',ART.cannon,440),-70+S.gun*-30,-78,250,{r:S.gun*-.09});if(S.bait!=null&&!S.shot)img(ART.get(m.item+S.bait,()=>ART.icon(m.item,S.bait),160),-160,-28,66);lit(-250,-60,190,'255,200,110',.22)}
 if(S.shot){const s=S.shot;lit(s.x,s.y,120,'255,170,60',.7);img(ART.get(m.item+(S.bait||0),()=>ART.icon(m.item,S.bait||0),160),s.x,s.y,96*(s.z||1),{r:T*14})}
 if(S.light&&!S.pose){lit(S.light[0],S.light[1],70,'220,255,160',1);g.fillStyle='#f4ffd8';g.beginPath();g.arc(S.light[0],S.light[1],11+sin(T*9)*2,0,TAU);g.fill()}
 if(S.pose)pose(dt);drawParts(dt);m.front(v);rise();tags(-140)}

/* ================= KHUNG HÌNH ================= */
function size(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,1.5,1700/Math.max(W,1));cv.width=W*D;cv.height=H*D}
const snap=()=>Object.assign(cam,to);SC.snap=snap;
function frame(ms){const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;step(dt);requestAnimationFrame(frame)}
function step(dt){T+=dt;for(const w of tw.slice()){w.t+=dt*1000;const q=Math.min(1,w.t/w.ms);w.f(w.e(q),q);if(q>=1){tw.splice(tw.indexOf(w),1);w.r()}}
 const k=1-Math.exp(-camK*dt*SC.speed);for(const p in to)cam[p]=lerp(cam[p],to[p],k);
 if(!W)size();if(!Z.end)return;const sx=cam.x,sy=cam.y;if(shake>.2){cam.x+=rr(-shake,shake);cam.y+=rr(-shake,shake);shake*=.9}
 DN()?down(dt):up(dt);cam.x=sx;cam.y=sy;
 if(T>nextFlash){nextFlash=T+rr(13,24);flash=.24;SC.onFlash&&SC.onFlash()}if(flash>.01){g.setTransform(1,0,0,1,0,0);g.globalAlpha=flash;g.fillStyle='#cfe2ff';g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1;flash*=.88}}
SC.step=step;addEventListener('resize',()=>{size();SC.lay&&SC.lay(SC.at)});

/* ---------- góc máy ---------- */
SC.lay=(at,k)=>{SC.at=at;if(!W)size();const oc=DN(),vw=900*W/H,tall=vw<980;
 if(at==='panel'){/* cảnh bên trái, khung chữ bên phải (màn hình dọc: cảnh ở trên) */const z=tall?Math.min(.8,vw/900):Math.min(.96,vw*.5/800);look(oc?{x:-60,y:-165,z,ax:tall?.5:.262,ay:tall?.24:.52}:{x:-20,y:-190,z,ax:tall?.5:.25,ay:tall?.24:.56},k||3)}
 else if(at==='prey'){const p=S.prey;look({x:p.hx,y:p.hy+20,z:tall?.8:1.35,ax:tall?.5:.24,ay:tall?.24:.52},k||3)}
 else if(at==='deep')look({x:0,y:oc?Math.min(760,Z.end*.5):-1000,z:tall?vw/1500:.95,ax:.5,ay:.5},k||1.6);
 else look(oc?{x:-20,y:-150,z:tall?vw/900:1,ax:.5,ay:.55}:{x:-20,y:-240,z:tall?vw/900:1,ax:.5,ay:.62},k||3)};
SC.home=()=>{Object.assign(S,{prey:null,pose:null,light:null,shot:null,cone:0,bend:0,back:0,rise:null,hf:'ok',fire:.2,line:null});K.forEach(k=>k.lit=0);if(DN())S.line=[-352,-190]};

/* ---------- ĐI SĂN: mồi / đốm sáng lượn qua từng bạn rồi dừng ở con mồi ---------- */
SC.aim=async(prey,on)=>{const oc=DN(),L=K.filter(k=>k!==S.hunter&&k!==prey&&!k.out);on=on||(()=>{});S.prey=prey;S.pose=null;SC.preload(prey);
 const P=oc?S.line=[-352,-190]:S.light=[-20,-170],fi=MP().cr==='fish',mouth=k=>oc?(fi?[k.x-82,k.y-46]:[k.x,k.y-84]):[k.x-110,k.y-40];
 if(oc){S.hf='wow';SC.lay('wide',3);await run(420,t=>S.back=-.03*t);on('cast');const a=[P[0],P[1]];await run(520,t=>{P[0]=lerp(a[0],-420,t);P[1]=lerp(a[1],0,t)-sin(t*3.14)*120;S.bend=-t*.5});S.back=0;S.bend=0;splash(-420,0,34);on('splash')}else{S.hf='wow';SC.lay('wide',3);await SC.wait(700);on('cast')}
 const seq=[];let q=null;const m=Math.min(L.length?8:0,3+L.length);for(let i=0;i<m;i++){let k;do k=pick(L);while(k===q&&L.length>1);q=k;seq.push(k)}
 /* máy quay lặn theo mồi */const fol=()=>{const s=900*W/H,z=s<980?.62:.92;look({x:P[0]*.35,y:P[1],z,ax:.5,ay:.52},3.4)};
 const go=async(k,ms)=>{const a=[P[0],P[1]],b=mouth(k);await run(ms,t=>{const c=mouth(k);P[0]=lerp(a[0],c[0],t)+sin(t*3.14)*60*(b[0]>a[0]?-1:1);P[1]=lerp(a[1],c[1],t);fol();if(oc&&Math.random()<.3)bubbles(P[0],P[1],1)});K.forEach(x=>x.lit=0);k.lit=1};
 for(let i=0;i<seq.length;i++){const k=seq[i],d=Math.abs(mouth(k)[1]-P[1]);await go(k,(i?230+i*i*11:900)+d*.45);on('tick',i);k.sd=Math.random()<.5?-1:1;await SC.wait(90+i*24);k.scare=T;k.lit=0}
 await go(prey,1250);on('near');await SC.wait(650);
 prey.lit=0;SC.shake(16);if(oc){bubbles(prey.x-60,prey.y,26);S.pose={kind:'fish',x:prey.x,y:prey.y,z:.82,r:0,f:'wow',fast:1,hook:1,tag:1};S.light=null}else{S.light=null;S.pose={kind:'bird',x:prey.hx,y:prey.hy,z:.86,r:0,f:'wow',flap:1,tag:1};SC.lay('prey',4)}on('got')};
/* kéo cá lên thuyền · chiếu đèn vào chim */
SC.catchIt=async on=>{const p=S.pose,oc=DN(),HX=MP().cr==='fish'?40:0;if(!oc){await run(700,t=>S.cone=t);p.flap=0;SC.lay('prey');return}
 await SC.wait(650);const x=p.x,y=p.y,E=[-352,-84];on('reel');S.hf='laugh';await run(Math.min(2600,900+y*.8),t=>{p.x=lerp(x,E[0],t);p.y=lerp(y,40,t);S.line=[p.x-HX,p.y-84];S.bend=.8+sin(T*20)*.2;look({x:p.x*.4,y:p.y-80,z:.95,ax:.5,ay:.5},5);if(Math.random()<.5)bubbles(p.x,p.y+40,1)},t=>t<.15?t*t*3:out((t-.15)/.85)*.93+.07);
 on('splash');splash(E[0],0,46);SC.lay('panel',3.4);await run(620,t=>{p.x=E[0];p.y=lerp(40,E[1],t)-sin(t*3.14)*50;p.z=lerp(.82,.92,t);S.line=[p.x-HX,p.y-90];S.bend=.8-.45*t},out);p.fast=0;S.hf='ok'};
/* đặt thẳng vào cảnh đang trả lời (mở lại trang giữa chừng) */
SC.poseAt=()=>{SC.home();const k=S.prey=SC.keep;SC.preload(k);if(DN()){S.pose={kind:'fish',x:-352,y:-84,z:.92,r:0,f:'wow',hook:1,tag:1};S.line=[MP().cr==='fish'?-392:-352,-174];S.bend=.35;SC.lay('panel')}else{S.pose={kind:'bird',x:k.hx,y:k.hy,z:.86,r:0,f:'wow',tag:1};S.cone=1;SC.lay('prey')}};
/* trả lời đúng: thoát */
SC.right=async on=>{const p=S.pose,oc=DN();p.f='laugh';S.hf='sad';if(oc){p.hook=0;p.fast=1;const x=p.x,y=p.y;S.line=[-352,-200];S.bend=-.3;await run(950,t=>{p.x=lerp(x,x-70,t);p.y=lerp(y,120,t*t)-sin(t*3.14)*190;p.r=-t*5.8},t=>t);S.bend=0;on('splash');splash(p.x,0,52);p.r=0;await run(700,t=>{p.y=lerp(120,380,t);p.x-=1.5})}
 else{S.gun=1;on('boom');const b={x:p.x+40,y:p.y+720,z:1};S.shot=b;const y=p.y,x=p.x;p.flap=1;run(420,t=>S.gun=1-t);await run(620,t=>{b.x=lerp(x+40,x+20,t);b.y=lerp(y+720,y,t);p.x=x-190*Math.pow(t,3);p.y=y-120*Math.pow(t,3)},t=>t);const x2=p.x,y2=p.y;await run(420,t=>{b.x=lerp(x+20,x+90,t);b.y=lerp(y,y-420,t);b.z=1-t*.3},t=>t);S.shot=null;on('splat');emit(26,()=>({x:b.x,y:b.y,vx:rr(-260,260),vy:rr(-260,140),g:700,r:rr(6,18),c:pick(['#e8762c','#ffb02e','#c4581c']),l:rr(.6,1.2)}));S.cone=0;await run(700,t=>{p.x=lerp(x2,x,t);p.y=lerp(y2,y,t)-sin(t*3.14)*60});p.flap=0}};
/* trả lời sai: lên bếp nướng */
SC.wrong=async on=>{const p=S.pose,oc=DN();p.f='sad';S.hf='laugh';const G=oc?[186,-196]:[215,-150],HAND=oc?[14,-176]:[-172,-150];
 if(oc){p.hook=0;p.tag=0;const x=p.x,y=p.y;S.line=[-352,-200];S.bend=0;await run(900,t=>{p.x=lerp(x,G[0],t);p.y=lerp(y,G[1],t)-sin(t*3.14)*230;p.r=t*TAU;p.z=lerp(.92,.72,t)});p.r=0}
 else{S.gun=1;on('boom');const b={x:p.x+40,y:p.y+720,z:1},x=p.x,y=p.y;S.shot=b;run(420,t=>S.gun=1-t);await run(620,t=>{b.x=lerp(x+40,x,t);b.y=lerp(y+720,y+30,t)},t=>t);S.shot=null;SC.shake(18);on('hit');S.cone=0;p.tag=0;emit(46,()=>({k:'f',x:x+rr(-40,40),y:y+rr(-50,50),vx:rr(-280,280),vy:rr(-320,60),g:190,r:rr(12,24),s:rr(-5,5),a:rr(0,6),c:pick([ART.BC[S.prey.i%8],'#e9dfc6','#8a8296']),l:rr(1.4,2.8)}));emit(16,()=>({x,y,vx:rr(-260,260),vy:rr(-260,140),g:700,r:rr(6,16),c:pick(['#e8762c','#ffb02e']),l:rr(.5,1)}));
  p.flap=1;await run(1500,t=>{p.x=lerp(x,G[0],t);p.y=lerp(y,G[1]-10,t);p.r=t*TAU*2;look({x:p.x*.6,y:p.y,z:.95,ax:.3,ay:.45},6)},inn);SC.lay('panel',4);p.kind='roast';p.r=0;p.z=1}
 on('sizzle');SC.shake(8);if(oc)p.roast=1;emit(16,()=>({k:'s',x:G[0]+rr(-60,60),y:G[1],vx:rr(-20,20),vy:rr(-120,-50),r:rr(12,30),c:'#b9b4c4',o:.4,l:rr(.9,1.8)}));await run(1900,t=>{S.fire=.35+.65*sin(t*3.14);p.y=G[1]+sin(T*18)*2;if(Math.random()<.35)emit(1,()=>({k:'s',x:G[0]+rr(-60,60),y:G[1]-20,vx:rr(-12,12),vy:rr(-110,-60),r:rr(12,28),c:'#b9b4c4',o:.32,l:1.6}))},t=>t);
 /* ăn */const x=p.x,y=p.y,z=p.z;await run(520,t=>{p.x=lerp(x,HAND[0],t);p.y=lerp(y,HAND[1],t)-sin(t*3.14)*60;p.z=lerp(z,oc?.42:.55,t)});if(!oc){p.kind='drum';p.z=.95}
 for(let i=0;i<4;i++){on('munch');emit(9,()=>({x:HAND[0]-30,y:HAND[1]-10,vx:rr(-150,120),vy:rr(-200,-30),g:800,r:rr(3,7),c:pick(['#dd9348','#b9652a','#f1d3a0']),l:rr(.4,.8)}));await run(260,t=>{p.x=HAND[0]-sin(t*3.14)*26;p.r=sin(t*3.14)*-.25});if(i===1&&oc){p.kind='bones';p.z=.6}}
 if(oc){const a=p.x,b=p.y;await run(900,t=>{p.x=lerp(a,330,t);p.y=lerp(b,110,t*t)-sin(t*3.14)*150;p.r=t*9},t=>t);splash(330,0,20);on('splash')}else await run(500,t=>{p.y+=3;p.r=t*3});

 /* hoá hồn ma */S.pose=null;S.fire=.25;const q=S.rise={k:Object.assign({},S.prey,{ghost:SC.kind}),x:HAND[0],y:HAND[1],z:.3,a:0};on('ghost');S.hf='wow';await run(1500,t=>{q.a=Math.min(1,t*1.6);q.z=lerp(.3,1,t);q.x=lerp(HAND[0],REST()[0],t)+sin(t*9)*50*(1-t);q.y=lerp(HAND[1],REST()[1],t)});q.tag=1};
const REST=()=>DN()?[150,-330]:[60,-330];
/* đặt lại cảnh sau khi đã có kết quả */
SC.after=(ok,k)=>{SC.home();if(!ok&&k)S.rise={k:Object.assign({},k,{ghost:SC.kind}),x:REST()[0],y:REST()[1],z:1,a:1,tag:1};S.prey=null;S.hf=ok?'sad':'laugh';SC.lay('panel')};
SC.kit={g,sin,cos,lerp,clamp,pick,rr,TAU,seeded,lit,fog,img,poly,sky,moon,band,flames,emit,stars,cam,S,get T(){return T},get K(){return K},get Z(){return Z}};
size();requestAnimationFrame(frame);
})();
