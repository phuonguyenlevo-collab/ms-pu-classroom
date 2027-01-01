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
