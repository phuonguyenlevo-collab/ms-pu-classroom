/* =====================================================================
   game.js · 13 kiểu chơi dùng cho mọi theme (danh sách game từng theme ở trochoi.js, hình 3D lấy qua THUONG.F)
   const g=GAME.mo(khung,{th,g:0..4,q:[{w,o:[4 từ, có từ đúng]}],i:câu bắt đầu,say(w),hush(),ans(i,đúng_ngay_lần_đầu),done()}); g.stop()
   Sai thì học sinh thấy nghĩa của từ vừa chọn rồi chọn lại tới khi đúng; điểm chỉ tính lần chọn đầu.
   ===================================================================== */
{
const F=THUONG.F,esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const seg=s=>s?s.match(/.\ufe0f?(?:\u200d.\ufe0f?)*/gu):[],img=(e,z,c='')=>`<img class="${c}" src="${F(e)}" style="width:${z}px;height:${z}px" alt="" draggable="false">`;
const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}return a},one=a=>a[Math.random()*a.length|0],K=THUONG.keu;
const nhan=w=>{const n=w.length;return `<span class="nh ${n>16?'x3':n>9?'x2':''}">${esc(w)}</span>`};
const goc=new URL('../',document.currentScript.src).href;

function mo(H0,o){
const T=THEME[o.th],[kieu,ten,huong,S]=TROCHOI[o.th][o.g],Q=o.q,lon=T.nh==='lon',toc=lon?.7:T.nh==='be'?.82:1;
let i=o.i||0,sai=0,khoa=1,chet=0,W=0,H=0,last=0,raf=0,dau=1,keyf=null,chamf=null;const tick=new Set(),hen=new Set();
/* nền = cảnh của theme, bỏ các món hiện dần */
const ng=document.createElement('div');ng.innerHTML=T.svg().replace(/id="(\w+)"/g,'id="$1-n"').replace(/#(\w+)\)/g,'#$1-n)');/* mã màu riêng, vì cảnh gốc đang ẩn thì màu loang của nó cũng tắt */ng.querySelectorAll('.at,.di,.dp,#rk,.tr').forEach(e=>e.remove());
H0.innerHTML=`<div class="san s-${kieu}"><div class="nen">${ng.innerHTML}</div><div class="sj"></div><div class="hoi" role="status"></div><div class="sao"></div><div class="bao" role="status"></div></div>`;
const R=H0.firstElementChild,J=R.querySelector('.sj'),HO=R.querySelector('.hoi'),SA=R.querySelector('.sao'),BA=R.querySelector('.bao');
const do_=()=>{W=R.clientWidth;H=R.clientHeight};do_();const nho=()=>W<620,Z=()=>nho()?.74:1;
const cho=(ms,f)=>{const t=setTimeout(()=>{hen.delete(t);if(!chet)f()},ms);hen.add(t);return t};
const ngu=ms=>new Promise(r=>cho(ms,r));
/* ---------- vật trên sân ---------- */
function ob(h,x,y,c='',f){const e=document.createElement(f?'button':'div');if(f){e.type='button';e.onclick=v=>{v.stopPropagation();if(!khoa&&!chet)f(b)}}e.className='ob '+c;e.innerHTML=h;J.appendChild(e);const b={e,x,y,r:0,s:1,o:1};put(b);return b}
const put=b=>{b.e.style.transform=`translate(-50%,-50%) translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px) rotate(${b.r.toFixed(1)}deg) scale(${b.s.toFixed(3)})`;b.e.style.opacity=b.o},rm=b=>b&&b.e.remove();
const EZ={out:t=>1-(1-t)**3,in:t=>t*t,io:t=>t<.5?2*t*t:1-(2-2*t)**2/2,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,lin:t=>t};
function di(b,to,ms,ez='out',arc=0){return new Promise(res=>{const fr={};for(const k in to)fr[k]=b[k];let t=0;const f=dt=>{t=Math.min(1,t+dt*1000/ms);const e=EZ[ez](t);for(const k in to)b[k]=fr[k]+(to[k]-fr[k])*e;if(arc)b.y-=Math.sin(Math.PI*t)*arc;put(b);if(t>=1){tick.delete(f);res()}};tick.add(f)})}
const loop=n=>{if(chet)return;if(!R.isConnected)return stop();raf=requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000||0);last=n;[...tick].forEach(f=>f(dt))};
const no=(b,e,n=8,xa=70)=>{const r=R.getBoundingClientRect();THUONG.ban(r.left+b.x,r.top+b.y,e||'✨',lon?Math.ceil(n*.6):n,xa,24)};
const vat=(e,z,w,c='')=>`<span class="hv ${c}">${img(e,Math.round(z*Z()))}</span>${w?nhan(w.w):''}`;
/* ---------- câu hỏi ---------- */
const sao=()=>SA.innerHTML=Q.map((_,k)=>`<img class="${k<i?'co':''}" src="${F('⭐')}" alt="">`).join('');
const nghe=()=>`<button type="button" class="lo" aria-label="Listen again">${img('🔊',nho()?34:42)}</button>`;
function hoi(kc){const q=Q[i],w=q.w,ng=!kc&&i%2===1;HO.className='hoi';HO.innerHTML=(kc||ng?nghe():'')+(ng?'<b>Listen!</b>':`${w.im?`<img class="hp" src="${esc(/^data:/.test(w.im)?w.im:goc+w.im)}" alt="">`:''}<b>${esc(w.vi)}</b>`)+(dau?`<small>${esc(huong)}</small>`:'');dau=0;const l=HO.querySelector('.lo');if(l)l.onclick=()=>o.say(w);if(kc||ng)o.say(w);sao();sai=0}
const nhac=t=>{HO.className='hoi nhac';HO.innerHTML=`<b>${esc(t)}</b>`};
let baoT=0;const bao=(h,c)=>{BA.className='bao on '+c;BA.innerHTML=h;clearTimeout(baoT);baoT=cho(c==='g'?1700:2100,()=>BA.className='bao')};
const la=w=>`<b>${esc(w.w)}</b> ${esc(w.vi)}`;
function nham(w){sai=1;o.no();if(w)bao('Not this one! '+la(w),'r')}
function dung(ms=1500){const q=Q[i],k=i;o.ok();o.ans(k,!sai);bao(la(q.w),'g');o.say(q.w);i++;sao();const s=SA.children[k];s&&s.animate([{transform:'scale(2.6) rotate(-40deg)'},{transform:'none'}],{duration:600,easing:'cubic-bezier(.3,1.6,.5,1)'});return ngu(ms)}
function het(){khoa=1;tick.clear();THUONG.keu('no');const e=one(seg(S.t||S.g||S.v||S.n));J.innerHTML='';HO.className='hoi an';R.insertAdjacentHTML('beforeend',`<div class="het">${img(e,nho()?96:130,'nhun')}<h3>Well done!</h3><button type="button" class="go">Next</button></div>`);for(let k=0;k<(lon?3:7);k++)cho(k*150,()=>no({x:W*(.15+Math.random()*.7),y:H*(.15+Math.random()*.5)},one(seg(S.h||S.t||'🎉')),7,90));R.querySelector('.het .go').onclick=()=>{stop();o.done()}}
const tiep=f=>{if(i<Q.length)f();else het()};
/* đủ 4 (hoặc n) lựa chọn, luôn có từ đúng */
const chon=n=>{const q=Q[i],a=q.o.filter(w=>w.w!==q.w.w);return shuf([q.w,...a.slice(0,n-1)])},laDung=w=>w.w===Q[i].w.w;

/* ---------- ô gõ nguyên từ: c.chu(phần đã gõ đúng) mỗi chữ cái đúng, c.xong() khi đủ từ. Gõ sai cả từ (Enter hoặc đủ chữ) thì hiện từ đúng rồi gõ lại ---------- */
function oGo(c){const f=document.createElement('form');f.className='go-tu';f.innerHTML=`<input class="goo" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type the word" placeholder="Type the word"><button type="button" class="goi" aria-label="Hint">${img('💡',nho()?30:36)}</button>`;R.appendChild(f);const I=f.firstChild,chuan=s=>s.replace(/[’‘`]/g,"'").replace(/\s+/g,' ').toLowerCase();let max=0,kh=1;
 const dat=()=>{const t=HO.offsetTop+HO.offsetHeight+10;f.style.top=t+'px';BA.style.top=t+f.offsetHeight+12+'px'},loi=()=>{I.classList.remove('sai');void I.offsetWidth;I.classList.add('sai')},w=()=>chuan(Q[i].w.w);
 const lo=()=>{nham();loi();bao('Look: '+la(Q[i].w),'r');o.say(Q[i].w);const k=i;I.readOnly=true;cho(2200,()=>{if(i!==k||kh)return;I.readOnly=false;I.value='';max=0;I.classList.remove('sai');I.focus({preventScroll:true})})};
 /* điện thoại: bàn phím che nửa màn hình nên kéo sân lên sát mép trên */
 I.onfocus=()=>{if(nho())cho(300,()=>R.scrollIntoView({block:'start',behavior:'smooth'}))};
 I.oninput=()=>{if(kh)return;const v=chuan(I.value).replace(/^ /,''),d=w();if(d.startsWith(v)){I.classList.remove('sai');if(v===d){kh=1;khoa=1;I.readOnly=true;I.classList.add('dung');f.classList.add('an');c.chu(1);c.xong();return}if(v.length>max){max=v.length;THUONG.keu('go');c.chu(v.length/d.length)}}else{loi();if(v.length>=d.length)lo()}};
 f.onsubmit=e=>{e.preventDefault();if(!kh&&!I.readOnly&&I.value.trim())lo()};
 f.querySelector('.goi').onclick=()=>{if(kh||I.readOnly)return;sai=1;const d=Q[i].w.w;let n=0;while(n<I.value.length&&chuan(I.value)[n]===w()[n])n++;I.value=d.slice(0,Math.min(n+1,d.length-1));I._cu=null;I._gb=I.value;I.oninput();I.focus({preventScroll:true})};
 return{moi(){kh=0;max=0;I.value='';I._gb='';I.readOnly=false;I.className='goo';f.classList.remove('an');dat();cho(60,dat);if(matchMedia('(hover:hover)').matches||document.activeElement===I)I.focus({preventScroll:true})}}}

/* ================= 13 KIỂU CHƠI ================= */
const CHOI={
ban(){let L=[],n=0;const sung=ob(img(S.s,Math.round(100*Z())),W/2,H-46*Z(),'duoi');sung.r=S.sq||0;put(sung);const top=nho()?150:140;
 const vong=()=>{L.forEach(b=>rm(b));const c=chon(4),dy=(H-top-150*Z())/3;L=c.map((w,j)=>{const t=seg(S.t),b=ob(vat(t[(j+i)%t.length],104,w,S.pop?'treo':'vo'),0,0,'bay',ha);b.w=w;b.d=j%2?1:-1;b.v=(W*.055+34+Math.random()*26)*toc;b.x=W*(.14+.24*((j*2+i)%4))+Math.random()*30;b.y0=top+dy*j;b.p=Math.random()*6;if(b.d>0&&!S.pop)b.e.querySelector('.hv').classList.add('lat');b.s=.1;di(b,{s:1},500,'back');return b});hoi();khoa=0};
 tick.add(dt=>{n+=dt;L.forEach(b=>{if(b.dung)return;b.x+=b.d*b.v*dt;const m=80*Z();if(b.x>W+m)b.x=-m;if(b.x<-m)b.x=W+m;b.y=b.y0+Math.sin(n*2.2+b.p)*9;b.r=Math.sin(n*3+b.p)*4;put(b)})});
 async function ha(b){khoa=1;b.dung=1;const g=Math.atan2(b.y-sung.y,b.x-sung.x)*57.3;K('vut');di(sung,{r:(S.sq||0)+Math.max(-50,Math.min(50,(g+90)*.6)),s:1.18},120);const d=ob(img(S.p,Math.round(46*Z())),sung.x,sung.y-30);await di(d,{x:b.x,y:b.y,r:540},300,'lin');rm(d);di(sung,{s:1,r:S.sq||0},250);
  if(laDung(b.w)){no(b,S.h,12,100);L.filter(x=>x!==b).forEach(x=>{x.dung=1;di(x,{o:0,y:x.y-60},600)});if(S.pop){K('no');di(b,{s:1.7,o:0},260)}else di(b,{y:H-60,r:b.r+400},900,'in').then(()=>{no(b,S.h,8,60);K('nhay')});await dung(1700);tiep(vong)}
  else{nham(b.w);no(b,'💨',5,50);await di(b,{x:b.x+26,r:-20},90);await di(b,{x:b.x-52,r:20},110);b.e.classList.add('tat');await di(b,{y:-90},700,'in');L=L.filter(x=>x!==b);rm(b);khoa=0}}
 vong()},

trong(){const c4=nho()?[[.27,.5],[.73,.5],[.27,.8],[.73,.8]]:[[.16,.66],[.385,.66],[.61,.66],[.835,.66]],t=seg(S.t);let P=[];const gio=ob(`${img(S.r,Math.round(92*Z()))}<span class="dem">0</span>`,W-58*Z(),nho()?H-44:H-52,'duoi');
 const luong=()=>c4.map(([x,y],j)=>{const b=ob(`<span class="luong" style="--d:${S.d}"></span><span class="cay"></span>`,W*x,H*y,'o-dat',go);b.j=j;b.st=0;return b});
 async function vong(){P.forEach(rm);P=luong();nhac(S.o);khoa=0}
 async function go(b){const c=b.e.querySelector('.cay');if(b.st===0){b.st=1;K('nuoc');const s=ob(img(S.x,Math.round(46*Z())),b.x,b.y-130);di(s,{y:b.y-14},300,'in').then(()=>{rm(s);c.innerHTML=img(S.x,Math.round(48*Z()),'moc');no(b,'✨',4,40)});if(P.every(p=>p.st===1))cho(450,cham)}
  else if(b.st===2)hai(b)}
 function cham(){nhac(S.c[1]+'!');const n=ob(`<span class="nutc">${img(S.c[0],Math.round(76*Z()))}<b>${esc(S.c[1])}</b></span>`,W/2,nho()?H*.29:H*.3,'nutto',async()=>{khoa=1;const lua=/🔥|☀/.test(S.c[0]);K(lua?'lua':'nuoc');rm(n);
   P.forEach((p,j)=>{for(let k=0;k<3;k++)cho(j*90+k*150,()=>{const d=ob(img(S.c[0],Math.round((lua?34:28)*Z())),p.x+(k-1)*26,lua?p.y+50:p.y-150);di(d,{y:lua?p.y:p.y-20,o:.2},480,'in').then(()=>rm(d))})});
   await ngu(650);P.forEach(p=>p.e.querySelector('.cay').innerHTML=img(S.m,Math.round(66*Z()),'moc'));K('nhay');await ngu(650);const c=chon(4);P.forEach((p,j)=>{p.w=c[j];p.st=2;p.e.setAttribute('aria-label',c[j].w);p.e.querySelector('.cay').innerHTML=vat(t[(j+i)%t.length],104,c[j],'moc');no(p,'✨',5,60)});K('chuong');hoi();khoa=0})}
 async function hai(b){khoa=1;if(laDung(b.w)){const c=b.e.querySelector('.cay'),v=ob(c.querySelector('.hv').outerHTML,b.x,b.y-30);c.innerHTML='';K('dan');no(b,'✨',10,90);const d=dung(1700);await di(v,{y:b.y-110,s:1.25},260);await di(v,{x:gio.x,y:gio.y-14,s:.45,r:360},620,'io',60);rm(v);gio.e.querySelector('.dem').textContent=i;gio.s=1.3;di(gio,{s:1},400,'back');await d;tiep(vong)}
  else{nham(b.w);await di(b,{r:-7},80);await di(b,{r:7},100);await di(b,{r:0},80);b.st=3;b.e.classList.add('tat');khoa=0}}
 vong()},

dua(){const t0=nho()?128:122,lh=(H-t0-14)/3,ly=k=>t0+lh*(k+.5);J.insertAdjacentHTML('beforeend',[0,1,2].map(k=>`<div class="lan" style="top:${t0+lh*k+3}px;height:${lh-6}px;--d:${S.d};--t:${toc}"></div>`).join(''));
 const g=seg(S.g);let G=[],n=0,k=1,nhanh=1;const vx=W*(nho()?.17:.15),xe=ob(`<span class="hv" style="transform:${S.l?'scaleX(-1)':''} rotate(${S.q||0}deg)">${img(S.v,Math.round(118*Z()))}</span>`,vx,ly(1),'xe');
 const sang=x=>{x=Math.max(0,Math.min(2,x));if(x===k)return;xe.e.style.setProperty('--ng',(x-k)*9+'deg');cho(200,()=>xe.e.style.setProperty('--ng','0deg'));k=x;THUONG.tone(300+x*60,0,.12,'triangle',.08,520)};
 chamf=(x,y)=>sang(Math.floor((y-t0)/lh));keyf=e=>{if(e.key==='ArrowUp')sang(k-1);else if(e.key==='ArrowDown')sang(k+1);else return;e.preventDefault()};
 const vong=(lai)=>{G.forEach(rm);const c=chon(3);G=c.map((w,j)=>{const b=ob(vat(g[(j+i)%g.length],84,w,''),W+110,ly(j),'cong');b.w=w;return b});if(!lai)hoi();khoa=0};
 tick.add(dt=>{n+=dt;xe.y+=(ly(k)-xe.y)*Math.min(1,dt*9);xe.x+=(vx+(nhanh>1?46:0)-xe.x)*Math.min(1,dt*5);xe.r+=((ly(k)-xe.y)*.12-xe.r)*Math.min(1,dt*10);put(xe);
  if((xe.t=(xe.t||0)+dt)>.16&&!lon||xe.t>.4){xe.t=0;const p=ob(img(S.h,Math.round(26*Z())),xe.x-52*Z(),xe.y+(Math.random()-.3)*22,'sau');di(p,{x:xe.x-150*Z(),o:0,s:.4},700,'lin').then(()=>rm(p))}
  if(khoa)return;const v=(W*.13+56)*toc;G.forEach(b=>{b.x-=v*dt;put(b)});if(G[0]&&G[0].x<xe.x+52*Z()){const b=G[k];khoa=1;va(b)}});
 async function va(b){if(laDung(b.w)){nhanh=3;R.classList.add('phong');no(b,S.h,12,110);K('xe');G.forEach(x=>di(x,x===b?{s:1.5,o:0}:{x:-140},x===b?350:500,'in'));await dung(1600);nhanh=1;R.classList.remove('phong');tiep(vong)}
  else{nham(b.w);R.classList.add('rung');no(b,'💥',7,70);G.forEach(x=>di(x,{x:x.x+W*.12,o:x===b?.1:1},400));await ngu(420);R.classList.remove('rung');G.forEach(x=>di(x,{x:W+130},700,'in'));await ngu(760);vong(1)}}
 cho(200,()=>vong())},

cau(){const t=seg(S.t),yb=nho()?150:140;let L=[],n=0;const th=ob(img(S.v,Math.round(104*Z())),W/2,yb,'thuyen'),day=document.createElement('div');day.className='day-cau';J.appendChild(day);const m=ob(img(S.h,Math.round(48*Z())),W/2,yb+70*Z());
 const ve=()=>{day.style.left=m.x+'px';day.style.top=yb+18+'px';day.style.height=Math.max(0,m.y-yb-34*Z())+'px'};
 const vong=()=>{L.forEach(rm);const y0=yb+118*Z(),dy=(H-y0-84*Z())/(S.yen&&!nho()?1:3),xs=shuf([.14,.38,.62,.86]);L=chon(4).map((w,j)=>{const b=ob(vat(t[(j+i)%t.length],S.yen?98:92,w,S.yen?'':'vo'),0,0,S.yen?'':'boi',tha);b.w=w;if(S.yen&&!nho()){b.x=W*xs[j];b.y0=y0+dy*(.5+.35*(j%2))}else{b.x=W*(S.yen?(j%2?.72:.28):xs[j]);b.y0=y0+dy*j}b.y=b.y0;b.d=j%2?1:-1;b.v=S.yen?0:(24+Math.random()*30)*toc;if(b.d>0&&!S.yen)b.e.querySelector('.hv').classList.add('lat');b.p=Math.random()*6;b.s=.2;di(b,{s:1},500,'back');return b});hoi();khoa=0};
 tick.add(dt=>{n+=dt;th.y=yb+Math.sin(n*1.6)*3;put(th);if(!m.ban){m.x+=(th.x-m.x)*.2;m.r=Math.sin(n*2)*8;put(m)}ve();L.forEach(b=>{if(b.dung)return;b.x+=b.d*b.v*dt;const e=70*Z();if(b.x>W-e||b.x<e){b.d=b.x<e?1:-1;b.x=Math.max(e,Math.min(W-e,b.x));if(!S.yen)b.e.querySelector('.hv').classList.toggle('lat',b.d>0)}b.y=b.y0+(S.yen?0:Math.sin(n*1.8+b.p)*7);put(b)})});
 async function tha(b){khoa=1;b.dung=1;m.ban=1;K('vut');di(m,{x:b.x},420,'io');await di(th,{x:b.x},420,'io');await di(m,{y:b.y-46*Z()},420,'in');K('nuoc');no(b,S.yen?'✨':'🫧',6,50);
  if(laDung(b.w)){const d=dung(1900);di(b,{y:yb+66*Z(),s:.9},800,'io');await di(m,{y:yb+22*Z()},800,'io');no(th,'✨',10,90);await di(b,{y:yb,s:.2,o:0},300,'in');L=L.filter(x=>x!==b);rm(b);await d;m.ban=0;di(m,{y:yb+70*Z()},200);tiep(vong)}
  else{nham(b.w);di(b,{y:b.y-40,r:22},260);await di(m,{y:m.y-40},260);di(m,{y:yb+70*Z()},420,'io');await di(b,{y:b.y0,r:0},420,'in');b.e.classList.add('tat');b.dung=0;m.ban=0;khoa=0}}
 vong()},

chu(){let L=[],D=null,slot,can,k;const NHAC=[523,587,659,698,784,880,988,1047,1175,1319,1397,1568];
 const vong=()=>{L.forEach(rm);rm(D);J.querySelectorAll('svg').forEach(x=>x.remove());const w=Q[i].w.w,tu=/\s/.test(w)&&(w.replace(/[^a-z]/gi,'').length>12||w.split(' ').length>2),ds=tu?w.split(/\s+/):[...w].filter(c=>/\S/.test(c));can=ds;k=0;
  const nh=tu?Q[i].o.filter(x=>x.w!==w).flatMap(x=>x.w.split(/\s+/)).filter(x=>!ds.includes(x)).slice(0,2):shuf([...'aeioustrnlm'].filter(c=>!w.toLowerCase().includes(c))).slice(0,ds.length>9?1:2),all=shuf([...ds,...nh]),n=all.length;
  const cot=tu?(nho()?2:4):nho()?Math.min(4,Math.ceil(n/Math.ceil(n/4))):Math.min(7,n>8?Math.ceil(n/2):n>5?Math.ceil(n/2):n),hg=Math.ceil(n/cot),y0=nho()?150:140,vh=H-y0-104*Z(),z=Math.min(tu?92:100,vh/hg*.86/Z(),W/cot*.95/Z());
  if(S.noi)J.insertAdjacentHTML('afterbegin','<svg class="noi"><polyline points=""/></svg>');
  L=all.map((c,j)=>{const r=Math.floor(j/cot),cr=r===hg-1?n-cot*r:cot,b=ob(`<span class="hv den">${img(S.t.match(/.\ufe0f?/gu)[j%seg(S.t).length],Math.round(z*Z()))}</span><span class="ch ${tu?'tu':''}">${esc(c)}</span>`,W*((j%cot+.5)/cr)*.94+W*.03+(Math.random()-.5)*14,y0+vh/hg*(r+.5)+(Math.random()-.5)*(vh/hg*.2),'chu',bam);b.c=c;b.s=.1;cho(j*50,()=>di(b,{s:1},450,'back'));return b});
  D=ob([...(tu?ds:w)].map(c=>tu?`<i class="tu"></i>`:/\s/.test(c)?'<u></u>':'<i></i>').join(''),W/2,H-46*Z(),'oc');slot=[...D.e.querySelectorAll('i')];hoi(1);khoa=0};
 async function bam(b){if(b.sang)return;if(b.c===can[k]){b.sang=1;b.e.classList.add('sang');slot[k].textContent=b.c;slot[k].classList.add('co');THUONG.tone(NHAC[k%12],0,.5,'triangle',.2);THUONG.tone(NHAC[k%12]*2,.03,.4,'sine',.07);no(b,'✨',6,55);b.s=1.3;di(b,{s:1.08},350,'back');
   if(S.noi){const p=J.querySelector('polyline');p.setAttribute('points',p.getAttribute('points')+` ${b.x},${b.y}`)}k++;if(k===can.length){khoa=1;L.filter(x=>!x.sang).forEach(x=>di(x,{o:.15},400));L.filter(x=>x.sang).forEach((x,j)=>cho(j*70,()=>{di(x,{y:x.y-26},200).then(()=>di(x,{y:x.y+26},260,'in'))}));await dung(2000);tiep(vong)}}
  else{if(!sai){sai=1}o.no();await di(b,{r:-14},70);await di(b,{r:14},90);di(b,{r:0},80)}}
 vong()},

hung(){const t=seg(S.t);let L=[],bx=W/2,n=0;const g=ob(img(S.r,Math.round(120*Z())),W/2,H-58*Z(),'gio');chamf=(x,y,m)=>{bx=Math.max(50*Z(),Math.min(W-50*Z(),x))};keyf=e=>{const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(!d)return;e.preventDefault();bx=Math.max(50,Math.min(W-50,bx+d*W*.13))};
 const cot=()=>shuf([.14,.38,.62,.86]);
 const vong=()=>{L.forEach(rm);const c=cot(),h=shuf([0,1,2,3]);L=chon(4).map((w,j)=>{const b=ob(vat(t[(j+i)%t.length],82,w,''),W*c[j],30-h[j]*H*.22,'roi2');b.w=w;return b});hoi();khoa=0};
 tick.add(dt=>{n+=dt;g.r=(bx-g.x)*.12;g.x+=(bx-g.x)*Math.min(1,dt*11);g.r=Math.max(-16,Math.min(16,g.r));put(g);if(khoa)return;const v=(H*.15+34)*toc;for(const b of L){if(b.dung)continue;b.y+=v*dt;b.r=Math.sin(n*1.7+b.x)*6;put(b);
   if(b.y>H-108*Z()&&b.y<H-46*Z()&&Math.abs(b.x-g.x)<62*Z()){khoa=1;an(b);return}if(b.y>H+60){b.y=-70-Math.random()*60;const dg=L.filter(x=>x!==b&&x.y<H*.3).map(x=>x.x);b.x=(cot().map(x=>x*W).find(x=>!dg.some(z=>Math.abs(z-x)<W*.15))||W*.5)}}});
 async function an(b){b.dung=1;if(laDung(b.w)){no(g,'✨',12,100);di(b,{x:g.x,y:g.y-10,s:.3,o:0},260,'in');g.s=1.25;di(g,{s:1},450,'back');K('nhay');L.filter(x=>x!==b).forEach(x=>di(x,{o:0,y:x.y+50},500));await dung(1600);tiep(vong)}
  else{nham(b.w);no(b,'💨',6,60);di(b,{y:b.y-150,x:b.x+(b.x<W/2?-1:1)*90,r:300,o:0},620);await ngu(650);L=L.filter(x=>x!==b);rm(b);khoa=0}}
 vong()},

leo(){let P=[],de,n=0;const yb=H-66*Z(),ym=H*(nho()?.55:.52),bw=()=>Math.round(W*(nho()?.3:.25)),bac=(w,x,y)=>ob(`<span class="bac" style="--d:${S.b};width:${bw()}px"><em>${img(S.t,Math.round(34*Z()))}</em>${w?nhan(w.w):''}</span>`,x,y,'',w?nhay:null);
 de=bac(null,W/2,yb);const nv=ob(`<span class="hv">${img(S.v,Math.round(104*Z()))}</span>`,W/2,yb-76*Z(),'nv');J.insertAdjacentHTML('beforeend',`<div class="cot">${img(S.e,34)}<b></b></div>`);const cot=J.querySelector('.cot b');
 const vong=()=>{P=chon(3).map((w,j)=>{const b=bac(w,W*[.18,.5,.82][j],-60);b.w=w;di(b,{y:ym+(j%2?-14:12)*Z()},600+j*90,'back');return b});J.appendChild(nv.e);hoi();cho(500,()=>khoa=0)};
 tick.add(dt=>{n+=dt;if(!nv.ban){nv.e.firstChild.style.transform=`translateY(${Math.abs(Math.sin(n*3))*-6}px)`}});
 async function nhay(b){khoa=1;nv.ban=1;nv.e.classList.toggle('lat',b.x>nv.x);K('nhay');await di(nv,{x:b.x,y:b.y-70*Z()},520,'io',90*Z());
  if(laDung(b.w)){no(nv,'✨',10,90);const d=dung(1800);cot.style.height=i/Q.length*100+'%';await ngu(500);const dy=yb-b.y;R.querySelector('.nen').style.transform=`translateY(${i*8}px) scale(1.22)`;P.filter(x=>x!==b).concat(de).forEach(x=>di(x,{y:x.y+dy,o:0},600).then(()=>rm(x)));di(b,{y:yb},600);b.e.disabled=true;await di(nv,{y:nv.y+dy},600);de=b;await d;nv.ban=0;tiep(vong)}
  else{nham(b.w);di(b,{y:H+90,r:18},700,'in').then(()=>rm(b));P=P.filter(x=>x!==b);await ngu(120);await di(nv,{x:de.x,y:yb-76*Z(),r:360},620,'io',40);nv.r=0;put(nv);nv.ban=0;khoa=0}}
 vong()},

phuc(){const kh=shuf(seg(S.k)),t=seg(S.t),yq=H-(nho()?170:138);let M=[],k=null;J.insertAdjacentHTML('beforeend',`<div class="quay" style="--d:${S.d};top:${yq-10}px"></div>`);const hu=ob(`${img(S.r,Math.round(54*Z()))}<span class="dem">0</span>`,W-52*Z(),yq-46*Z(),'duoi');
 const yk=yq-88*Z();async function vong(){M.forEach(rm);nhac('Next, please!');k=ob(`<span class="hv">${/🏎|🏍|🚗|🚓|🚙|🚚/u.test(kh[i%kh.length])?'':`<i class="than" style="--a:var(--c${i%4+1})"></i>`}${img(kh[i%kh.length],Math.round(150*Z()))}</span>`,-100,yk,'khach');J.insertBefore(k.e,J.querySelector('.quay'));K('chuong');await di(k,{x:W/2},900,'out');
  M=chon(4).map((w,j)=>{const b=ob(vat(t[(j+i)%t.length],nho()?84:92,w,''),nho()?W*[.27,.73][j%2]:W*(.14+.24*j),nho()?yq+42+(j>1?76:0):yq+62,'mon'+(nho()?' ngang':''),dua);b.w=w;b.s=.1;cho(j*70,()=>di(b,{s:1},400,'back'));return b});hoi();khoa=0}
 async function dua(b){khoa=1;K('vut');const x=b.x,y=b.y;await di(b,{x:W/2+(b.x<W/2?-1:1)*70*Z(),y:yk+46*Z()},420,'io',40);
  if(laDung(b.w)){K('ly');k.e.classList.add('vui');no(k,S.r,12,120);const d=dung(1900);const q=ob(img(S.r,Math.round(46*Z())),k.x,k.y);di(b,{x:k.x,y:k.y+30,s:.4,o:0},500,'in');di(q,{x:hu.x,y:hu.y},700,'io',70).then(()=>{rm(q);hu.e.querySelector('.dem').textContent=i;hu.s=1.3;di(hu,{s:1},350,'back')});await ngu(900);await di(k,{x:W+130},700,'in');rm(k);await d;tiep(vong)}
  else{nham(b.w);k.e.classList.add('lac');await ngu(450);k.e.classList.remove('lac');await di(b,{x,y},400,'io');b.e.classList.add('tat');khoa=0}}
 vong()},

lat(){const ds=[...new Map([...Q.slice(i).map(q=>q.w),...Q.flatMap(q=>q.o)].map(w=>[w.w,w])).values()].slice(0,Math.min(6,Math.max(4,Q.length-i))),bat=i;let mo=[],xong=0;const C=shuf(ds.flatMap(w=>[{w,k:0},{w,k:1}])),n=C.length,c=nho()?3:n>8?Math.ceil(n/2/1)>5?6:5:4,h=Math.ceil(n/c);
 nhac(huong);sao();const g=document.createElement('div');g.className='luoi';g.style.cssText=`--c:${c};--h:${h}`;
 g.innerHTML=C.map((x,j)=>`<button type="button" class="the" data-j="${j}" aria-label="Card ${j+1}"><span class="sau2">${img(seg(S.t)[0],nho()?44:62)}</span><span class="mat ${x.k?'ng':''}">${x.k?(x.w.im?`<img class="hp" src="${esc(/^data:/.test(x.w.im)?x.w.im:goc+x.w.im)}" alt="">`:'')+`<b>${esc(x.w.vi)}</b>`:`<b class="${x.w.w.length>10?'x2':''}">${esc(x.w.w)}</b>`}</span></button>`).join('');J.appendChild(g);khoa=0;
 g.onclick=async e=>{const b=e.target.closest('.the');if(!b||khoa||b.classList.contains('mo'))return;const x=C[b.dataset.j];b.classList.add('mo');K('vut');if(!x.k)o.say(x.w);mo.push([b,x]);if(mo.length<2)return;khoa=1;const[[a,p],[d,q]]=mo;mo=[];
  if(p.w.w===q.w.w){await ngu(350);o.ok();bao(la(p.w),'g');if(p.k===1&&q.k===0||1)xong++;[a,d].forEach(z=>{z.classList.add('trung');const r=z.getBoundingClientRect();THUONG.ban(r.left+r.width/2,r.top+r.height/2,seg(S.t)[0],lon?4:8,70,24)});const m=bat+Math.round(xong/ds.length*(Q.length-bat));while(i<m){o.ans(i,true);i++}sao();if(xong===ds.length){await ngu(1500);het()}else khoa=0}
  else{THUONG.tone(260,0,.2,'triangle',.12,190);await ngu(1000);a.classList.remove('mo');d.classList.remove('mo');khoa=0}}},

/* ----- 3 kiểu gõ nguyên từ: gban, gdua, glam dùng chung ô gõ này ----- */
gban(){const t=seg(S.t),y=()=>nho()?310:H*.68,nha=ob(img(S.s,Math.round(150*Z())),W*.13+10,y(),'');let k=null,lui=0;
 const o1=oGo({chu(){K('vut');const d=ob(img(S.p,Math.round(34*Z())),nha.x+40,nha.y-20);di(d,{x:k.x,y:k.y,r:360},180,'lin').then(()=>{rm(d);if(k){no(k,S.h,3,40);k.x=Math.min(W*.9,k.x+W*.035);k.s=.85;di(k,{s:1},160)}})},
  async xong(){const b=k;k=null;for(let j=0;j<3;j++)cho(j*70,()=>{const d=ob(img(S.p,Math.round(48*Z())),nha.x+40,nha.y-20);di(d,{x:b.x,y:b.y,r:540},220,'lin').then(()=>rm(d))});await ngu(260);no(b,S.h,14,130);K('no');di(b,{x:W+140,y:b.y-H*.3,r:720},900,'out').then(()=>rm(b));await dung(1700);tiep(vong)}});
 const vong=()=>{k=ob(img(t[i%t.length],Math.round(118*Z())),W+70,y(),'ke');hoi(1);o1.moi();khoa=0};
 let n=0;tick.add(dt=>{n+=dt;if(!k)return;k.y=y()+Math.sin(n*4)*7;if(lui>0){lui-=dt;k.x+=W*.5*dt}else k.x-=(W*.035+5)*toc*dt;if(k.x<nha.x+120*Z()){lui=1.1;no(nha,'💨',6,60);K('nhay');nha.r=-10;di(nha,{r:0},400,'back')}put(k)});vong()},

gdua(){const t0=nho()?226:H*.47,lh=nho()?96:(H-t0-16)/2,x0=70*Z(),x1=W-96*Z(),N=Q.length;J.insertAdjacentHTML('beforeend',[0,1].map(k=>`<div class="lan" style="top:${t0+lh*k+3}px;height:${lh-6}px;--d:${S.d};--t:${toc}"></div>`).join(''));
 ob(img(S.e,Math.round(76*Z())),W-48*Z(),t0+lh*.5-4,'dichd');ob(img(S.e,Math.round(76*Z())),W-48*Z(),t0+lh*1.5-4,'dichd');
 const xe=(e,k,l,q)=>ob(`<span class="hv" style="transform:${l?'scaleX(-1)':''} rotate(${q||0}deg)">${img(e,Math.round(Math.min(lh*.95/Z(),k?92:112)*Z()))}</span>`,x0,t0+lh*(k+.5)-4,'xe');
 const ta=xe(S.v,0,S.l,S.q),dt2=xe(S.b,1,S.bl,0);let f=0,g=0,n=0,tr=0,chay=1;
 const o1=oGo({chu(p){f=(i+p*.95)/N;R.classList.add('phong');clearTimeout(tr);tr=setTimeout(()=>R.classList.remove('phong'),350);no({x:ta.x-50*Z(),y:ta.y},S.h,2,34)},
  async xong(){f=(i+1)/N;K('xe');no(ta,S.h,10,100);R.classList.add('phong');if(i===N-1){chay=0;K('no')}await dung(1500);R.classList.remove('phong');tiep(vong)}});
 const vong=()=>{hoi(1);o1.moi();khoa=0};
 /* đối thủ chạy đều, bám sát nhưng không về đích trước học sinh */
 tick.add(dt=>{n+=dt;if(chay)g=Math.min(.94,f+.14,g+dt*toc/(N*8.5));const a=x0+(x1-x0)*f,b=x0+(x1-x0)*g;ta.r=Math.max(-7,(ta.x-a)*.04);ta.x+=(a-ta.x)*Math.min(1,dt*4);dt2.x+=(b-dt2.x)*Math.min(1,dt*3);ta.y=t0+lh*.5-4+Math.sin(n*7)*2;dt2.y=t0+lh*1.5-4+Math.sin(n*6)*2;put(ta);put(dt2)});vong()},

glam(){const kh=shuf(seg(S.k)),t=seg(S.t),yq=nho()?394:H-100;let k=null,m=null,mm='';J.insertAdjacentHTML('beforeend',`<div class="quay" style="--d:${S.d};top:${yq}px"></div>`);const hu=ob(`${img(S.r,Math.round(54*Z()))}<span class="dem">0</span>`,W-52*Z(),yq-40*Z(),'duoi'),xk=()=>W*(nho()?.27:.33),xm=()=>W*(nho()?.68:.62);
 const o1=oGo({chu(p){m.e.querySelector('.tq').style.setProperty('--f',p);m.s=1.09;di(m,{s:1},180);no({x:m.x,y:m.y-20},'✨',2,46)},
  async xong(){m.e.classList.add('xong');THUONG.keu('ly');no(m,S.r,10,110);const d=dung(2000);m.s=1.25;await di(m,{s:1},450,'back');await ngu(250);await di(m,{x:k.x+58*Z(),y:k.y+40*Z(),s:.6},500,'io',50);k.e.classList.add('vui');const q=ob(img(S.r,Math.round(46*Z())),k.x,k.y);di(q,{x:hu.x,y:hu.y},700,'io',70).then(()=>{rm(q);hu.e.querySelector('.dem').textContent=i;hu.s=1.3;di(hu,{s:1},350,'back')});await ngu(550);const a=m,b=k;di(a,{x:-90},650,'in').then(()=>rm(a));await di(b,{x:-150},650,'in');rm(b);await d;tiep(vong)}});
 async function vong(){k=ob(`<span class="hv">${/[🦖🦕🐊🐈]/u.test(kh[i%kh.length])?'':`<i class="than" style="--a:var(--c${i%4+1})"></i>`}${img(kh[i%kh.length],Math.round(138*Z()))}</span>`,-100,yq-70*Z(),'khach');J.insertBefore(k.e,J.querySelector('.quay'));K('chuong');mm=t[i%t.length];const s=F(mm);
  m=ob(`<span class="tq to"><img class="bo" src="${s}" alt=""><img class="day" src="${s}" alt=""><img class="mo" src="${s}" alt=""><span class="hat h-${/[☕🍵🍲🍜🍞🥐🥧🥖🍖🥟]/u.test(mm)?'khoi':'lap'}"><i></i><i></i><i></i></span></span>`,xm(),yq-58*Z(),'');m.s=.1;di(m,{s:1},450,'back');hoi(1);o1.moi();khoa=0;await di(k,{x:xk()},800,'out')}
 vong()},

tron(){const c=nho()?2:3,hg=6/c,y0=nho()?168:176,who=seg(S.n);let t=0,C=[],hien=[];const O=Array.from({length:6},(_,j)=>{const x=W*((j%c+.5)/c),y=y0+(H-y0-40*Z())/hg*(Math.floor(j/c)+.55);const b=ob(`<span class="hang" style="--d:${S.d};--z:${Z()}"><span class="ai"></span><span class="go2"></span><span class="bui2">${img(S.h,Math.round(66*Z()))}${img(S.h,Math.round(82*Z()))}${img(S.h,Math.round(62*Z()))}</span></span>`,x,y,'',tim);b.st=0;return b});
 const an=b=>{b.st=0;b.e.classList.remove('len')},len=(b,w,e)=>{b.st=1;b.w=w;b.e.querySelector('.ai').innerHTML=vat(e,96,w);b.e.setAttribute('aria-label',w.w);b.e.classList.add('len')};
 const dot=()=>{if(khoa||chet)return;const q=Q[i].w,cu=hien;hien.forEach(an);const nha=shuf(O.filter(b=>!cu.includes(b))).slice(0,3),w=shuf([q,...shuf(C.filter(x=>x.w!==q.w)).slice(0,2)]);cho(280,()=>{if(khoa)return;nha.forEach((b,j)=>w[j]&&len(b,w[j],who[(j+i+t)%who.length]));hien=nha;K('nhay')});t++};
 let dem=0;tick.add(dt=>{if(khoa)return;dem-=dt;if(dem<=0){dem=(lon?6:T.nh==='be'?5.4:4.4);dot()}});
 const vong=()=>{C=chon(4);O.forEach(an);hien=[];hoi();khoa=0;dem=.3};
 async function tim(b){if(!b.st)return;if(laDung(b.w)){khoa=1;b.e.classList.add('bat');no({x:b.x,y:b.y-50},'✨',12,100);K('nhay');hien.filter(x=>x!==b).forEach(an);await dung(1700);b.e.classList.remove('bat');an(b);await ngu(250);tiep(vong)}
  else{nham(b.w);no({x:b.x,y:b.y-40},'💨',5,50);C=C.filter(x=>x!==b.w);an(b)}}
 vong()}
};
/* ---------- khởi động ---------- */
const pt=e=>{const r=R.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
R.addEventListener('pointerdown',e=>{if(chamf&&!e.target.closest('.lo,.go')){chamf(...pt(e),0)}});
R.addEventListener('pointermove',e=>{if(chamf&&kieu==='hung'&&(e.pointerType==='mouse'||e.buttons)){chamf(...pt(e),1)}});
const kd=e=>{if(keyf&&!khoa)keyf(e)};document.addEventListener('keydown',kd);
let w0=innerWidth;const rs=()=>{if(innerWidth===w0||chet)return;w0=innerWidth;/* xoay máy: dựng lại sân ở câu đang làm */clearTimeout(rs.t);rs.t=setTimeout(()=>{if(chet||!R.isConnected)return;const k=i;stop();if(k<Q.length)api.con=mo(H0,Object.assign({},o,{i:k}));else o.done()},250)};addEventListener('resize',rs);
function stop(){chet=1;cancelAnimationFrame(raf);hen.forEach(clearTimeout);tick.clear();document.removeEventListener('keydown',kd);removeEventListener('resize',rs)}
raf=requestAnimationFrame(n=>{last=n;loop(n)});CHOI[kieu]();
const api={stop(){stop();api.con&&api.con.stop()},get i(){return api.con?api.con.i:i},q:Q,S,kieu,ten};return api}
const ten=(th,g)=>((window.TROCHOI[th]||[])[g]||[])[1]||'';
window.GAME={mo,ten};
}
