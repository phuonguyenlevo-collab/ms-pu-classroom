/* Khu vườn dùng chung cho trang chủ + mọi bài (Ms.Uyên (Pu) Classroom). window.VUON
   VUON.st                 lựa chọn đang lưu: v (vườn), troi sang|toi|gio, tet auto|on|off, roi many|few|off, canh on|off
   VUON.set(k,v)           đổi một lựa chọn (lưu trên máy, mọi cảnh tự vẽ lại)      VUON.onChange(f)
   VUON.canh(host,kieu)    gắn cảnh vào host: 'day' đủ khung · 'khung' khung ảnh bên phải · 'bai' dải đầu bài
   VUON.mo()               bảng Đổi vườn, sáng/tối, đồ Tết    VUON.sfx(k)  tiếng tap pick ok no end win warn
   VUON.dung(x,y,n)        cánh hoa tung (đúng)               VUON.mua()   mây tới tưới cây (sai)
   VUON.bo(host)           bồ công anh đếm giờ, .set(0..1)    Màu cho bài học: biến --pv* trên <html> */
(()=>{
if(!window.VUON){
const GOC=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');CH.goc(GOC);
const LS={g(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const GD=CH.GD,CAP=[['rau','thu'],['tao','cam']],R=document.documentElement;
const KEY={v:['pu-vuon','rau',Object.keys(GD)],troi:['pu-troi','sang',['sang','toi','gio']],tet:['pu-tet','auto',['auto','on','off']],roi:['pu-snow','many',['many','few','off']],canh:['pu-canh-bai','on',['on','off']]};
const st={};for(const k in KEY){const[n,d,a]=KEY[k],x=LS.g(n,d);st[k]=a.includes(x)?x:d}
/* mùng 1 Tết từng năm. Để "auto" thì đồ Tết tự hiện từ 1 tháng trước Tết tới rằm tháng Giêng */
const MUNG1=[[2027,1,6],[2028,0,26],[2029,1,13],[2030,1,3],[2031,0,23],[2032,1,11],[2033,0,31],[2034,1,19],[2035,1,8]];
const toiTet=()=>{const d=new Date(),h=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());for(const m of MUNG1){const n=Math.round((Date.UTC(...m)-h)/864e5);if(n>=-14)return n}return 999};
const laTet=()=>st.tet==='on'||(st.tet==='auto'&&toiTet()<=31),laToi=()=>{const h=new Date().getHours();return st.troi==='toi'||(st.troi==='gio'&&(h>=18||h<6))};
const V=window.VUON={st,GD,CH,toiTet,get tet(){return laTet()},get toi(){return laToi()},get vuon(){return GD[st.v]}};
const nghe=[];V.onChange=f=>nghe.push(f);
V.set=(k,v)=>{if(!KEY[k]||!KEY[k][2].includes(v))return;st[k]=v;LS.s(KEY[k][0],v);ap()};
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
const CSS=`/*CANH*/`;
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
 HOST.forEach(h=>{if(n!==tr)ve(h);else co(h)});tr=n;nghe.forEach(f=>{try{f(st)}catch(e){console.error(e)}});if(hop&&hop.open)veHop()}
/* theo giờ: tới 18 giờ tự lên đèn */
let cu=laToi();setInterval(()=>{if(laToi()!==cu){cu=laToi();ap()}},60000);
/* ---------- tiếng ---------- */
let AC=null,GF=null,chuoi=0;const BUF={};
const vol=()=>Math.max(0,Math.min(1,+LS.g('pu-fx-vol','80')/100));
V.volFx=v=>{if(v!==undefined){LS.s('pu-fx-vol',Math.round(v));if(GF)GF.gain.value=vol()}return Math.round(vol()*100)};
function ac(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();GF=AC.createGain();GF.gain.value=vol();GF.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC}
const tai=n=>BUF[n]=BUF[n]||fetch(GOC+'a/s-'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>ac().decodeAudioData(b,ok,no))).catch(()=>{delete BUF[n]});
async function keu(n){try{ac()}catch(e){return}const b=await tai(n);if(!b){const t=window.TET&&TET.snd[{ok3:'ok',oktet:'ok'}[n]||n];if(t)t();return}const s=AC.createBufferSource();s.buffer=b;s.connect(GF);s.start()}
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
/* ---------- đúng: cánh hoa tung · sai: mây tới tưới cây ---------- */
const it=matchMedia('(prefers-reduced-motion: reduce)');let FX=null,cx=innerWidth/2,cy=innerHeight/2,dangMua=false;
addEventListener('pointerdown',e=>{cx=e.clientX;cy=e.clientY},true);
const fx=()=>{if(FX&&FX.isConnected)return FX.shadowRoot;FX=document.createElement('div');FX.className='pu vn-fx';FX.style.cssText='position:fixed;inset:0;z-index:2147483200;pointer-events:none;overflow:hidden';FX.setAttribute('aria-hidden','true');FX.attachShadow({mode:'open'});document.body.append(FX);return FX.shadowRoot};
const FXC=`<style>.c{position:absolute;width:26px;height:26px;animation:pt var(--t) ease-out both}.c svg{width:100%;height:100%;display:block}@keyframes pt{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
.m{position:absolute;right:max(3vw,14px);bottom:0;width:clamp(120px,15vw,170px);animation:len 3.4s both}.m .fl{width:42%;display:block;margin:0 auto;overflow:visible;animation:lac .5s .9s 3}.m .fl .no{opacity:0}.cld{position:absolute;left:0;bottom:100%;width:100%;animation:troi 3.4s both;overflow:visible}
.m i{position:absolute;bottom:96%;width:5px;height:14px;border-radius:5px;background:#6fb3d2;opacity:0;animation:drp .7s linear}
@keyframes len{0%,100%{transform:translateY(130%)}12%,86%{transform:none}}@keyframes troi{0%{transform:translateX(90%);opacity:0}20%,80%{transform:none;opacity:1}100%{transform:translateX(-60%);opacity:0}}@keyframes lac{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}@keyframes drp{from{opacity:1}to{transform:translateY(80px);opacity:.2}}</style>`;
const lop=()=>{const r=fx();if(!r.firstChild)r.innerHTML=FXC;return r};
V.dung=(x=cx,y=cy,n=16)=>{if(it.matches||document.hidden)return;const F=lop(),c=['#ee8f6f','#f7c65b','#e2768e','#b08fd0','#9ccb77'];for(let i=0;i<Math.min(n,60);i++){const d=document.createElement('div'),a=Math.random()*6.283,q=70+Math.random()*170;d.className='c';d.style.cssText=`left:${x-13}px;top:${y-13}px;--x:${Math.cos(a)*q}px;--y:${Math.sin(a)*q*.7-90}px;--r:${Math.random()*500}deg;--t:${1.3+Math.random()}s`;
 d.innerHTML=`<svg viewBox="-12 -12 24 24"><path d="M0-10C8-6 7 6 0 10C-7 6-8-6 0-10Z" fill="${c[i%5]}"/></svg>`;F.append(d);setTimeout(()=>d.remove(),2400)}};
V.mua=()=>{if(dangMua||it.matches||document.hidden)return;dangMua=true;const m=document.createElement('div');m.className='m';m.innerHTML=CH.bloom((Math.random()*4)|0)+CH.cloud()+Array.from({length:14},(_,k)=>`<i style="left:${26+Math.random()*46}%;animation-delay:${.8+k*.1}s"></i>`).join('');lop().append(m);setTimeout(()=>{m.remove();dangMua=false},3500)};
/* ---------- bồ công anh đếm giờ ---------- */
V.bo=host=>{const N=36,h=document.createElement('span');h.style.cssText='display:block;width:104px;height:128px;margin:0 auto 4px';h.attachShadow({mode:'open'}).innerHTML=`<style>svg{width:100%;height:100%;overflow:visible}.hat{transition:transform 3.4s ease-out,opacity 3s}.hat.x{transform:translate(var(--x),var(--y)) rotate(40deg);opacity:0}</style>`+CH.dande(N);host.prepend(h);
 return{set(f){const c=Math.ceil(Math.max(0,Math.min(1,f))*N);h.shadowRoot.querySelectorAll('.hat').forEach((e,i)=>e.classList.toggle('x',i>=c))}}};
/* ---------- bảng Đổi vườn ---------- */
let hop=null;const nut=(k,a)=>`<div class="r">${a.map(([v,t])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${st[k]===v}">${t}</button>`).join('')}</div>`;
function veHop(){const g=GD[st.v];hop.style.cssText=`--gi:${g.ui[0]};--ch:${g.ui[1]};--mo:${g.ui[2]};--nh:${g.ui[4]};--a:${g.a2}`;
 hop.innerHTML=`<div class="d"><h2>Hôm nay ngồi vườn nào?</h2><button data-x>Đóng</button></div>
 <div class="g">${CAP.flat().map(k=>`<button data-k="v" data-v="${k}" aria-pressed="${k===st.v}"><img src="${GOC}img/v-${k}.jpg" alt="">${GD[k].ten}</button>`).join('')}</div>
 <h3>Trời</h3>${nut('troi',[['sang','Buổi sáng'],['toi','Buổi tối'],['gio','Theo giờ thật']])}
 <h3>Trang trí Tết</h3>${nut('tet',[['auto','Tự bật khi gần Tết'],['on','Bật'],['off','Tắt']])}
 <h3>Lá và hoa rơi</h3>${nut('roi',[['many','Nhiều'],['few','Ít'],['off','Tắt']])}
 ${window.VUON_NHA?'':`<h3>Dải vườn ở đầu bài</h3>${nut('canh',[['on','Hiện'],['off','Ẩn']])}`}`}
V.mo=()=>{if(!hop){const h=document.createElement('div');h.className='pu vn-hop';document.body.append(h);const r=h.attachShadow({mode:'open'});r.innerHTML=`<style>dialog{border:0;border-radius:28px;background:var(--gi);color:var(--ch);width:min(760px,calc(100vw - 20px));max-height:90vh;padding:20px 22px 24px;overflow:auto;box-sizing:border-box;font:700 16px/1.35 Nunito,"Be Vietnam Pro",system-ui,sans-serif}dialog::backdrop{background:#1b2c22a0}*{box-sizing:border-box}
 h2,h3{margin:0;font-family:Fraunces,Georgia,serif;line-height:1.15}h2{font-size:1.7rem}h3{font-size:1.15rem;margin:18px 0 8px}.d{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}
 button{font:inherit;font-weight:800;color:inherit;border:0;border-radius:99px;background:#fff;min-height:44px;padding:6px 18px;cursor:pointer}button:focus-visible{outline:3px solid var(--a);outline-offset:2px}.r{display:flex;flex-wrap:wrap;gap:8px}[aria-pressed=true]{background:var(--a);color:#fff}.d button{background:var(--nh)}
 .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.g button{padding:0 0 10px;border-radius:20px;overflow:hidden;font:700 1.08rem Fraunces,Georgia,serif}.g img{display:block;width:100%;aspect-ratio:16/8;object-fit:cover;margin-bottom:8px}.g [aria-pressed=true]{outline:4px solid var(--a)}</style><dialog aria-label="Đổi vườn"></dialog>`;
  hop=r.querySelector('dialog');hop.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===hop)hop.close();return}if('x' in b.dataset)return hop.close();V.sfx('pick');V.set(b.dataset.k,b.dataset.v)})}
 veHop();if(!hop.open)hop.showModal()};
/* ---------- chữ kiểu + CSS dùng ngoài trang ---------- */
const s=document.createElement('style');s.textContent=(window.VUON_NHA?CH.css():'')+`html[data-tet="0"] .dtet{display:none}
.vn-loi{position:absolute;z-index:2147481500;transform:translate(-50%,-100%);background:#fffefb;color:#33291f;border-radius:20px;padding:10px 18px;font:800 17px/1.35 Nunito,"Be Vietnam Pro",sans-serif;width:max-content;max-width:min(270px,70vw);text-align:center;box-shadow:0 8px 22px #2a142044;animation:vn-loi .3s cubic-bezier(.3,1.6,.5,1)}.vn-loi::after{content:"";position:absolute;left:calc(50% + var(--mui,0px));bottom:-9px;width:18px;height:18px;margin-left:-9px;background:inherit;transform:rotate(45deg);border-radius:0 0 4px 0}@keyframes vn-loi{from{opacity:0;transform:translate(-50%,-80%) scale(.7)}}`;
document.head.append(s);
if(!document.getElementById('vn-font')){const l=document.createElement('link');l.id='vn-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&family=Nunito:wght@500;700;800;900&display=swap';document.head.append(l)}
ap();
}})();
