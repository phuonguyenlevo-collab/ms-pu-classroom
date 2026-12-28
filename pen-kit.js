/* =====================================================================
   pen-kit.js · chép từ bằng BÀN PHÍM hoặc BÚT cảm ứng (dùng chung mọi bài)
   - PEN.pen()          → true khi đang ở chế độ viết bút
   - PEN.n(mặc_định)    → số lần chép cô chọn (nhớ trên máy)
   - PEN.bar(mặc_định,{num:0}) → HTML thanh chọn chế độ + số lần (num:0 = bài có ô chọn số lần riêng); đổi xong gọi PEN.onchange()
   - PEN.pads(từ,n,{big}) → HTML các ô viết tay (không phải ô nhập nên không bật bàn phím)
   - PEN.onfull(từ)     → bài tự đặt: gọi khi mọi ô của từ đã có chữ và bút nghỉ 2 giây
   - PEN.onbox(từ)      → bài tự đặt: gọi mỗi khi viết xong 1 ô (kêu “ting” như typing)
   - PEN.clear(từ) / PEN.clear() → xoá nét của 1 từ / tất cả
   Nét lưu dạng vector theo chiều cao ô (100 đơn vị) nên đổi cỡ chữ, xoay máy vẫn đúng.
   ===================================================================== */
(function(){
if(window.PEN)return;
const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const KEY='pu-but-'+location.pathname.replace(/index\.html$/,''),MAX=30,OPT=[5,10,15,20];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let D={};try{D=JSON.parse(LS.g(KEY)||'{}')||{}}catch(e){}
let sv=0;const flush=()=>{clearTimeout(sv);sv=0;LS.s(KEY,JSON.stringify(D))},save=()=>{if(!sv)sv=setTimeout(flush,600)};
addEventListener('pagehide',()=>{if(sv)flush()});
const P=window.PEN={onchange:null,onfull:null,onbox:null,
 pen:()=>LS.g('pu-chep-kieu')==='pen',
 n(def){const v=+LS.g('pu-chep-lan');return v>=1&&v<=MAX?v:def||10},
 clear(w){if(w==null)D={};else delete D[w];flush()},
 count:(w,n)=>{let c=0;for(let i=0;i<n;i++)if(inked(w,i))c++;return c},
 bar(def,o){const n=P.n(def),p=P.pen();return `<div class="pk-bar" data-def="${def||10}"><div class="pk-seg" role="group" aria-label="Cách luyện từ"><button type="button" data-pkm="type" aria-pressed="${!p}" class="${p?'':'on'}">⌨️ Typing<small>laptop</small></button><button type="button" data-pkm="pen" aria-pressed="${p}" class="${p?'on':''}">✍️ Viết bút<small>máy tính bảng</small></button></div>
  ${o&&o.num===0?'':`<div class="pk-num"><b>Số lần chép</b>${OPT.map(k=>`<button type="button" data-pkn="${k}" class="${k===n?'on':''}">${k}</button>`).join('')}<span class="pk-step"><button type="button" data-pkd="-1" aria-label="Bớt 1 lần">−</button><output>${n}</output><button type="button" data-pkd="1" aria-label="Thêm 1 lần">＋</button></span></div>`}
  ${p?'<p class="pk-tip">Đặt bút viết thẳng vào ô, bàn phím không hiện lên. Muốn cuộn trang thì kéo bằng ngón tay (nếu viết bằng ngón tay thì dùng 2 ngón để cuộn).</p>':''}</div>`},
 pads(w,n,o){o=o||{};const c=P.count(w,n),L=o.big?1:lines(w);return `<div class="pk-pad${o.big?' pk-big':''}${c>=n?' full':''}" data-pkw="${esc(w)}" data-pkc="${n}"><div class="pk-tool">${o.big?'':`<span class="pk-cnt">${c}/${n} ô</span>`}<button type="button" data-pku="1">↶ Bỏ nét cuối</button><button type="button" data-pkx="all">🧽 Xoá${o.big?'':' hết ô'}</button></div>
  <div class="pk-grid" style="--l:${L};--w:${o.big?Math.max(14,w.length*1.8):Math.max(8,w.length*1.15+2)}em">${Array.from({length:n},(_,i)=>`<div class="pk-cell${inked(w,i)?' ink':''}" data-pki="${i}"><svg viewBox="0 0 1 ${100*L}" preserveAspectRatio="xMinYMin meet" aria-hidden="true">${strokes(w,i).map(s=>`<path d="${path(s)}"/>`).join('')}</svg>${o.big?'':`<i>${i+1}</i><button type="button" data-pkx="${i}" aria-label="Xoá ô ${i+1}">✕</button>`}</div>`).join('')}</div></div>`}};
const lines=w=>{const n=w.replace(/^the:/,'').length;return n>60?3:n>26?2:1}; /* câu dài: ô cao 2–3 dòng kẻ */
const strokes=(w,i)=>(Object.hasOwn(D,w)&&D[w][i])||[];
const len=s=>{let l=0;for(let i=2;i<s.length;i+=2)l+=Math.hypot(s[i]-s[i-2],s[i+1]-s[i-1]);return l};
/* đủ nét cho số chữ cái của từ (không chấm đúng sai), để viết dở 1–2 chữ thì chưa tính */
const inked=(w,i)=>{const need=Math.max(25,20*w.replace(/^the:/,'').replace(/[^a-z]/gi,'').length);let l=0;for(const s of strokes(w,i))if((l+=len(s))>need)return true;return false};
let box=null;const heard=new Set();
function ding(){if(!box)return;const b=box;box=null;clearTimeout(b.t);const k=b.w+'|'+b.i;if(!heard.has(k)&&inked(b.w,b.i)){heard.add(k);P.onbox&&P.onbox(b.w)}}
function path(s){if(s.length<4)return `M${s[0]} ${s[1]}l.1 0`;let d=`M${s[0]} ${s[1]}`;for(let i=2;i<s.length-2;i+=2)d+=`Q${s[i]} ${s[i+1]} ${(s[i]+s[i+2])/2} ${(s[i+1]+s[i+3])/2}`;return d+`L${s[s.length-2]} ${s[s.length-1]}`}

/* ---------- vẽ ---------- */
let G=null,pan=null,lastPen=-1e9,penSeen=false;const tp=new Map(),wait={};
const info=c=>{const p=c.closest('.pk-pad');return {p,w:p.dataset.pkw,n:+p.dataset.pkc,i:+c.dataset.pki}};
function refresh(p,w,n){for(let i=0;i<n;i++)if(!inked(w,i))heard.delete(w+'|'+i);const c=P.count(w,n),t=p.querySelector('.pk-cnt');if(t)t.textContent=`${c}/${n} ô`;
 p.querySelectorAll('.pk-cell').forEach(x=>x.classList.toggle('ink',inked(w,+x.dataset.pki)));
 const was=p.classList.contains('full'),full=c>=n;clearTimeout(wait[w]);
 if(!full)p.classList.remove('full');
 else if(!was)wait[w]=setTimeout(()=>{if(!p.isConnected||P.count(w,n)<n)return;p.classList.add('full');P.onfull&&!p.classList.contains('pk-big')&&P.onfull(w,p)},2000)}
function repaint(c,w,i){c.querySelector('svg').innerHTML=strokes(w,i).map(s=>`<path d="${path(s)}"/>`).join('')}
function add(e){const s=G.s,x=Math.round((e.clientX-G.r.left)/G.k*10)/10,y=Math.round((e.clientY-G.r.top)/G.k*10)/10,l=s.length;
 if(l&&Math.hypot(x-s[l-2],y-s[l-1])<1)return;s.push(x,y)}
function drop(){if(G){G.el.remove();G=null}}
function scroller(e){while((e=e.parentElement)&&e!==document.body)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return window}
function mid(){let x=0,y=0;tp.forEach(p=>{x+=p[0];y+=p[1]});return [x/tp.size,y/tp.size]}
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.pk-cell');if(!c||e.target.closest('button'))return;
 if(e.pointerType==='mouse'&&e.button)return;e.preventDefault();
 const f=document.activeElement;if(f&&/^(INPUT|TEXTAREA)$/.test(f.tagName))f.blur();
 if(e.pointerType==='pen'){penSeen=true;lastPen=e.timeStamp;pan=null;if(G&&G.type==='touch')drop()}
 if(e.pointerType==='touch'){
  if(penSeen&&(G||e.timeStamp-lastPen<700||Math.max(e.width||0,e.height||0)>60))return; /* bàn tay tì lên máy */
  tp.set(e.pointerId,[e.clientX,e.clientY]);
  if(penSeen||tp.size>1){drop();pan=mid();pan.el=scroller(c);return}}
 if(G)return;
 const at=info(c);if(box&&(box.w!==at.w||box.i!==at.i))ding();else if(box)clearTimeout(box.t);
 clearTimeout(wait[at.w]);
 const r=c.querySelector('svg').getBoundingClientRect(),el=document.createElementNS('http://www.w3.org/2000/svg','path');c.querySelector('svg').appendChild(el);
 G={id:e.pointerId,type:e.pointerType,c,r,k:r.height/100/(c.closest('.pk-big')?1:lines(at.w)),s:[],el};add(e);el.setAttribute('d',path(G.s))},{passive:false});
document.addEventListener('pointermove',e=>{
 if(tp.has(e.pointerId)){tp.set(e.pointerId,[e.clientX,e.clientY]);if(pan){const m=mid();pan.el.scrollBy(0,pan[1]-m[1]);m.el=pan.el;pan=m;return}}
 if(!G||e.pointerId!==G.id)return;if(G.type==='pen')lastPen=e.timeStamp;
 const L=e.getCoalescedEvents?e.getCoalescedEvents():[];(L.length?L:[e]).forEach(add);G.el.setAttribute('d',path(G.s))});
function up(e){if(tp.delete(e.pointerId)&&pan){const el=pan.el;pan=tp.size?mid():null;if(pan)pan.el=el;return}
 if(!G||e.pointerId!==G.id)return;const g=G;G=null;if(g.type==='pen')lastPen=e.timeStamp;
 if(!g.c.isConnected)return;if(e.type==='pointercancel'){g.el.remove();return}
 const {p,w,n,i}=info(g.c);const W=Object.hasOwn(D,w)?D[w]:(D[w]={});(W[i]||(W[i]=[])).push(g.s);W.last=(W.last||[]).filter(x=>x!==i).concat(i);save();refresh(p,w,n);
 if(!p.classList.contains('pk-big')){if(box)clearTimeout(box.t);box={w,i,t:setTimeout(ding,1200)}}}
document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
/* iPad: chặn chọn chữ, kính lúp, chạm đôi phóng to khi đang viết trong ô */
document.addEventListener('touchstart',e=>{const t=e.target;if(t.closest&&t.closest('.pk-cell')&&!t.closest('button'))e.preventDefault()},{passive:false});

/* ---------- nút ---------- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pk-bar button,.pk-pad button');if(!b)return;const d=b.dataset;
 if(b.closest('.pk-bar')){const def=+b.closest('.pk-bar').dataset.def;
  if(d.pkm)LS.s('pu-chep-kieu',d.pkm);else LS.s('pu-chep-lan',Math.min(MAX,Math.max(1,d.pkn?+d.pkn:P.n(def)+ +d.pkd)));
  P.onchange&&P.onchange();return}
 const p=b.closest('.pk-pad'),w=p.dataset.pkw,n=+p.dataset.pkc,W=Object.hasOwn(D,w)?D[w]:null;if(!W)return;
 const cell=i=>p.querySelector(`[data-pki="${i}"]`);
 if(d.pkx==='all'){delete D[w];p.querySelectorAll('.pk-cell').forEach((c,i)=>repaint(c,w,i))}
 else if(d.pkx!=null){delete W[d.pkx];repaint(cell(d.pkx),w,+d.pkx)}
 else{const L=W.last||[];while(L.length){const i=L[L.length-1];if(!W[i]||!W[i].length){L.pop();continue}W[i].pop();if(!W[i].length)L.pop();if(cell(i))repaint(cell(i),w,i);break}}
 save();refresh(p,w,n)});

const S=document.createElement('style');S.textContent=`
.pk-bar{display:flex;flex-wrap:wrap;gap:.6em 1.2em;align-items:center;width:100%;font-family:"Be Vietnam Pro",system-ui,sans-serif}
.pk-bar button,.pk-tool button{font:inherit;font-weight:800;cursor:pointer;touch-action:manipulation;color:#5a1a0a}
.pk-seg{display:inline-flex;gap:.3em;padding:.3em;border-radius:1em;background:#fff3c4;border:2px solid #f6cd62}
.pk-seg button{border:0;background:none;border-radius:.75em;padding:.35em .95em;min-height:48px;line-height:1.15;text-align:center}
.pk-seg small{display:block;font-size:.68em;font-weight:600}
.pk-seg button.on{background:#c8161d;color:#fff}
.pk-num{display:inline-flex;flex-wrap:wrap;gap:.35em;align-items:center}
.pk-num>button,.pk-step button{min-width:46px;min-height:46px;border-radius:.7em;border:2px solid #f6cd62;background:#fff}
.pk-num>button.on{background:#2f7a34;border-color:#2f7a34;color:#fff}
.pk-step{display:inline-flex;align-items:center;gap:.3em;margin-left:.3em}.pk-step output{min-width:1.8em;text-align:center;font-weight:800;font-size:1.25em}
.pk-tip{flex-basis:100%;margin:0;font-size:.88em}
.pk-pad{margin-top:.5em}
.pk-tool{display:flex;flex-wrap:wrap;gap:.4em;align-items:center;margin-bottom:.4em}
.pk-tool button{border:2px solid #f6cd62;background:#fff;border-radius:.7em;min-height:42px;padding:.1em .7em;font-size:.85em}
.pk-cnt{font-weight:800;background:#ffdf7a;color:#5a1a0a;border-radius:1em;padding:.15em .8em}
.pk-pad.full .pk-cnt{background:#2f7a34;color:#fff}
.pk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--w)),1fr));gap:.5em}
.pk-cell{position:relative;height:calc(max(4.4em,84px)*var(--l,1));border:2px solid #f6cd62;border-radius:.7em;cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;
 background:linear-gradient(transparent 15%,#d9e8f7 15% 17%,transparent 17% 42%,#d9e8f7 42% 44%,transparent 44% 69%,#e58a8a 69% 71%,transparent 71% 92%,#d9e8f7 92% 94%,transparent 94%) 0 0/100% calc(100%/var(--l,1)),#fff}
.pk-cell.ink{border-color:#2f7a34}
.pk-cell svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:1}
.pk-cell path{fill:none;stroke:#1b3fa0;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.pk-cell i{position:absolute;left:.45em;top:.1em;font:700 .72em system-ui;color:#8a6a3a;pointer-events:none}
.pk-cell.ink i{color:#2f7a34}
.pk-cell button{position:absolute;right:0;top:0;width:34px;height:34px;border:0;background:none;color:#a33;font:700 15px system-ui;cursor:pointer;display:none;z-index:2}
.pk-cell.ink button{display:block}
.pk-pad.pk-big .pk-tool{justify-content:center}.pk-pad.pk-big .pk-grid{grid-template-columns:min(100%,var(--w));justify-content:center}
.pk-pad.pk-big .pk-cell{height:max(6em,120px)}.pk-pad.pk-big path{stroke-width:3}`;
document.head.appendChild(S);
})();
