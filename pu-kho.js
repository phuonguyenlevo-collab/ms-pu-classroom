/* =====================================================================
   PU-KHO · lấy file mp3 từ kho ngoài (Cloudflare R2) thay cho GitHub
   - Từ 29/12/2026 mp3 giọng đọc CHỈ nằm trên kho, trong repo đã xoá (còn assets/ và vuon/).
   - KHO = địa chỉ kho, kết thúc bằng "/". Để trống '' = TẮT (muốn tắt thật thì phải đưa mp3 về lại repo).
   - File trong kho giữ đúng đường dẫn như trong repo (vd voice/chung/abc.mp3).
   - Kho lỗi / im quá lâu → tự gọi kho lại 1 lần; vẫn không được → bài đọc giọng máy như trước.
   - Thử trên 1 máy trước khi bật cho cả web: localStorage pu-kho-thu = địa chỉ kho ('off' = tắt).
   pu-kit.js tự nạp file này; trang không dùng pu-kit thì gắn thẻ script riêng. Hướng dẫn: tools/kho_r2/README.md
   ===================================================================== */
(function(){
let KHO='https://pu-kho.mspuclassroom.workers.dev/';
const BO=/^(assets|vuon)\//;   /* nhạc nền, tiếng khu vườn đi qua WebAudio nên giữ trong repo */
const CHO=8000;                /* kho im lặng quá lâu (ms) thì gọi lại */
if(window.PU_KHO)return;
const ME=document.currentScript;if(!ME||!window.HTMLMediaElement)return;
const ROOT=new URL('.',ME.src).href;
try{const t=localStorage.getItem('pu-kho-thu');if(t)KHO=t==='off'?'':t}catch(e){}
window.PU_KHO={url:KHO};
if(!KHO)return;

/* địa chỉ mp3 trong web → {kho, goc = địa chỉ gọi lại lần 2}; không phải mp3 của web thì trả null */
function map(u){try{const x=new URL(u,document.baseURI),h=x.href;if(!h.startsWith(ROOT)||!/\.mp3$/i.test(x.pathname))return null;
  const p=h.slice(ROOT.length);return BO.test(p)?null:{kho:KHO+p,goc:KHO+p+(p.includes('?')?'&':'?')+'lai=1'}}catch(e){return null}}

const P=HTMLMediaElement.prototype,SRC=Object.getOwnPropertyDescriptor(P,'src'),play0=P.play;
function veGoc(a){const g=a.__goc;if(!g)return;const r=a.playbackRate;a.__goc=null;a.__doi=true;SRC.set.call(a,g);a.playbackRate=r}
function gac(a){if(a.__gac)return;a.__gac=true;a.addEventListener('error',e=>{if(a.__goc){e.stopImmediatePropagation();veGoc(a)}},true)}
Object.defineProperty(P,'src',{configurable:true,enumerable:SRC.enumerable,get(){return SRC.get.call(this)},
  set(v){const m=map(v);this.__doi=false;this.__goc=m?m.goc:null;if(m)gac(this);SRC.set.call(this,m?m.kho:v)}});
P.play=function(){const a=this;if(!a.__goc)return play0.call(a);
  const t=setTimeout(()=>{if(a.__goc&&!a.paused&&a.readyState<1)veGoc(a),play0.call(a).catch(()=>{})},CHO);
  return play0.call(a).then(()=>clearTimeout(t),e=>{clearTimeout(t);if(e&&e.name==='NotSupportedError')veGoc(a);
    if(a.__doi&&e&&(e.name==='NotSupportedError'||!a.paused)){a.__doi=false;return play0.call(a)}
    throw e})};
const A0=window.Audio;
window.Audio=function(u){const a=new A0();if(u!==undefined){a.preload='auto';a.src=u}return a};
window.Audio.prototype=A0.prototype;

/* thẻ <audio src> viết sẵn trong HTML: repo không còn file thì lấy từ kho */
window.addEventListener('error',e=>{const a=e.target;if(!(a instanceof HTMLMediaElement)||a.__gac||a.__thu)return;
  const m=map(a.currentSrc||a.getAttribute('src')||'');if(!m)return;a.__thu=true;e.stopImmediatePropagation();SRC.set.call(a,m.kho)},true);

/* fetch(…mp3) (game Bắt cóc) */
const F0=window.fetch;
if(F0)window.fetch=function(u,o){const m=typeof u==='string'?map(u):null;if(!m)return F0.apply(this,arguments);
  return F0.call(window,m.kho,o).then(r=>{if(!r.ok)throw 0;return r}).catch(()=>F0.call(window,m.goc,o))};
})();
