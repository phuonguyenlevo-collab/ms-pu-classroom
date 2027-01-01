/* =====================================================================
   PU-KIT · bộ công cụ chung cho mọi bài trong Ms.Uyên (Pu) Classroom
   - Hỏi tên học sinh trước khi vào bài (hoặc chế độ cả lớp)
   - Ghi nhận lượt vào bài + điểm nộp bài về Google Sheet của cô
   - Đồng hồ đếm ngược, gọi tên ngẫu nhiên chia đều, bảng ghi chú giảng bài
   - Khu vườn (vuon/vuon.js): cổng vào bài, dải vườn đầu bài, màu theo vườn, tiếng đúng sai; đồ Tết (tet.js) bật tắt được
   Cách gắn vào một bài:
   <script src="../pu-kit.js" data-id="MÃ_BÀI" [data-load="data.js,app.js"] [data-tools="board"]></script>
   ===================================================================== */
(function(){
const ME=document.currentScript;
const ROOT=new URL('.',ME.src).href;
/* mp3 lấy từ kho ngoài (pu-kho.js) – phải nạp ngay lúc này, trước khi bài phát tiếng đầu tiên */
if(!window.PU_KHO){if(document.readyState==='loading')document.write('<script src="'+ROOT+'pu-kho.js"><\/script>');else{const s=document.createElement('script');s.src=ROOT+'pu-kho.js';document.head.appendChild(s)}}
/* ---------- giọng đọc ổn định trên máy tính bảng (iPad/Android) ----------
   - iPad: danh sách giọng có chậm, không báo "voiceschanged" → dò lại rồi tự báo cho bài.
   - Đọc ngay sau cancel() hay bị nuốt → lùi 150ms. Cú chạm đầu "mở khoá" giọng đọc.
   - Máy không có giọng tiếng Anh / giọng máy không chạy (hay gặp ở Android, Samsung):
     sau ~1,2 giây không thấy bắt đầu đọc → tự đọc bằng giọng online (Google) qua <audio>.
   Vá chung cho mọi bài. Tắt giọng online: localStorage pu-tts-online = 'off'. */
(function(){const ss=window.speechSynthesis,SU=window.SpeechSynthesisUtterance;if(!ss||!SU||ss.__pu)return;ss.__pu=1;
  const FAKE={name:'Giọng online',lang:'en-GB',default:true,localService:false,voiceURI:'pu-online',__fake:1};
  let real=()=>{try{return ss.getVoices()||[]}catch(e){return[]}},noVoice=false;
  /* bỏ qua giọng giả khi bài gán u.voice */
  try{const pr=SU.prototype,d=Object.getOwnPropertyDescriptor(pr,'voice');if(d&&d.set)Object.defineProperty(pr,'voice',{configurable:true,enumerable:d.enumerable,get(){return d.get.call(this)},set(v){if(v&&v.__fake)return;try{d.set.call(this,v)}catch(e){}}})}catch(e){}
  const gv=ss.getVoices.bind(ss);ss.getVoices=function(){const v=gv()||[];return v.length?v:(noVoice?[FAKE]:v)};
  let n=0;const fire=()=>{try{const ev=new Event('voiceschanged');if(typeof ss.onvoiceschanged==='function')ss.onvoiceschanged(ev)}catch(e){}};
  const poll=()=>{if(gv().length){noVoice=false;fire();return}if(++n<32)setTimeout(poll,250);else{noVoice=true;fire()}};
  /* giọng online dự phòng */
  const online=()=>{try{return localStorage.getItem('pu-tts-online')!=='off'}catch(e){return true}};
  let A=null,AQ=[],cur=null;
  const stopA=()=>{AQ=[];if(A){try{A.pause()}catch(e){}A.onended=A.onerror=null;A=null}};
  const chunks=t=>{t=String(t||'').replace(/\s+/g,' ').trim();const out=[];while(t.length>180){let k=Math.max(t.lastIndexOf('. ',180),t.lastIndexOf(', ',180),t.lastIndexOf('? ',180),t.lastIndexOf('! ',180));if(k<40)k=t.lastIndexOf(' ',180);if(k<1)k=180;out.push(t.slice(0,k+1).trim());t=t.slice(k+1).trim()}if(t)out.push(t);return out};
  const ev=(u,type)=>{try{u.dispatchEvent(new Event(type))}catch(e){try{const f=u['on'+type];if(typeof f==='function')f.call(u,{type,utterance:u})}catch(x){}}};
  function speakOnline(u){stopA();try{oc()}catch(e){}cur=u;const lang=/^en/i.test(u.lang||'en')?(/US/i.test(u.lang)?'en-US':'en-GB'):(u.lang||'en-GB');
    AQ=chunks(u.text);if(!AQ.length){ev(u,'end');return}ev(u,'start');
    const next=()=>{if(cur!==u)return;const t=AQ.shift();if(t===undefined){A=null;ev(u,'end');return}
      const a=new Audio();A=a;try{a.referrerPolicy='no-referrer'}catch(e){}a.preload='auto';
      a.src='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl='+encodeURIComponent(lang)+'&q='+encodeURIComponent(t);
      a.volume=Math.max(0,Math.min(1,u.volume==null?1:u.volume));try{a.playbackRate=Math.max(.6,Math.min(1.6,u.rate||1))}catch(e){}
      a.onended=next;a.onerror=()=>{if(cur===u){A=null;ev(u,'error');ev(u,'end')}};const p=a.play();if(p&&p.catch)p.catch(()=>{if(cur===u){ev(u,'error');ev(u,'end')}})};
    next()}
  const orig=ss.speak.bind(ss),oc=ss.cancel.bind(ss);let lc=0;
  ss.cancel=function(){lc=Date.now();cur=null;stopA();kStop();try{return oc()}catch(e){}};
  const pz=ss.pause.bind(ss),rz=ss.resume.bind(ss);ss.pause=function(){if(KA){try{KA.pause()}catch(e){}}try{pz()}catch(e){}};ss.resume=function(){if(KA){try{KA.play()}catch(e){}}try{rz()}catch(e){}};
  /* ---- giọng Kokoro (mp3 thu sẵn, 3 giọng Heart · Bella · George luân phiên) ----
     Bài gắn pu-kit với data-voice → nạp voice/<mã bài>/list.js (window.PU_VOICE = danh sách mã).
     File nằm ở voice/chung/ (dùng chung mọi bài); mã có trong PU_VOICE_RIENG thì nằm ở voice/<mã bài>/. Không khai PU_VOICE_RIENG = tất cả ở voice/<mã bài>/.
     Câu nào có mp3 thì phát mp3 thay giọng máy; không có thì vẫn dùng giọng máy như cũ. */
  const VK=t=>String(t||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/[’‘]/g,"'").toLowerCase().replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').replace(/^[\s']+|[\s']+$/g,'');
  const VH=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
  let VS=null,VB='',VC='',VR=null,KQ=[],KA=null,KU=null;
  try{const id=document.currentScript&&document.currentScript.dataset;if(id&&id.voice!=null&&id.id){VB=new URL('voice/'+id.id+'/',document.currentScript.src).href;VC=new URL('voice/chung/',document.currentScript.src).href;
    const sc=document.createElement('script');sc.src=VB+'list.js';sc.onload=()=>{VS=new Set(window.PU_VOICE||[]);VR=window.PU_VOICE_RIENG?new Set(window.PU_VOICE_RIENG):null};document.head.appendChild(sc)}}catch(e){}
  const kStop=()=>{KQ=[];const a=KA,u=KU;KA=KU=null;if(a){a.onended=a.onerror=null;try{a.pause()}catch(e){}}if(u)ev(u,'end')};
  function kNext(){if(KA)return;const u=KQ.shift();if(!u)return;const h=VH(VK(u.text));
    if(!VS||!VS.has(h)){speakSys(u);return}
    const a=new Audio((VR&&!VR.has(h)?VC:VB)+h+'.mp3');KA=a;KU=u;a.volume=Math.max(0,Math.min(1,u.volume==null?1:u.volume));
    try{const r=u.rate||1;a.playbackRate=r<.75?.85:(r>1.25?1.15:1)}catch(e){}
    let st=false;const fin=(bad)=>{if(KA!==a)return;KA=KU=null;if(bad&&!st){speakSys(u);return}ev(u,'end');kNext()};
    a.onplaying=()=>{if(!st){st=true;ev(u,'start')}};a.onended=()=>fin(false);a.onerror=()=>fin(true);
    const p=a.play();if(p&&p.catch)p.catch(()=>fin(true))}
  ss.speak=function(u){if(!u)return;
    if(VS&&!u.__puSilent&&!u.__puSys&&VS.has(VH(VK(u.text)))){KQ.push(u);kNext();return}
    speakSys(u)};
  try{const D=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ss),'speaking');if(D&&D.get)Object.defineProperty(ss,'speaking',{configurable:true,get(){return !!KA||D.get.call(ss)}})}catch(e){}
  function speakSys(u){if(!u)return;try{if(ss.paused)ss.resume()}catch(e){}
    if(u.__puSilent){try{orig(u)}catch(e){}return}
    try{if(!u.voice){const vs=gv(),w=String(u.lang||'en-GB').toLowerCase().replace('_','-');
      const v=vs.find(x=>x.lang.toLowerCase().replace('_','-')===w)||vs.find(x=>x.lang.toLowerCase().replace('_','-').startsWith(w.slice(0,2)));if(v)u.voice=v}}catch(e){}
    if(!String(u.text||'').trim()){try{orig(u)}catch(e){}return}
    if(!gv().length&&noVoice&&online()){speakOnline(u);return}
    let started=false;cur=u;const mark=()=>{started=true};
    try{u.addEventListener('start',mark);u.addEventListener('boundary',mark)}catch(e){}
    const go=()=>{let busy=false;try{busy=ss.pending||(ss.speaking&&Date.now()-lc>400)}catch(e){}try{orig(u)}catch(e){}
      if(online()&&!busy)setTimeout(()=>{if(!started&&cur===u)speakOnline(u)},1300)};
    const d=Date.now()-lc;if(d<150)setTimeout(go,150-d);else go()};
  let un=false;const unlock=()=>{if(un)return;un=true;try{const u=new SU(' ');u.volume=0;u.__puSilent=1;orig(u)}catch(e){}setTimeout(()=>{n=0;poll()},300)};
  ['touchend','pointerdown','keydown'].forEach(t=>document.addEventListener(t,unlock,{capture:true,once:true}));
  poll();
})();

/* che trang tới khi đổi xong màu, để không thấy bài chớp màu cũ (hoặc chớp sáng khi đang buổi tối) */
const HIEN=(()=>{const D=document.documentElement;if(window.PU_GAMEMUSIC||D.getAttribute('data-notone')==='')return()=>{};let t=0;try{const c=JSON.parse(localStorage.getItem('pu-chung')||'null'),b=c?c.troi:localStorage.getItem('pu-troi'),h=new Date().getHours();t=b==='toi'||(b==='gio'&&(h>=18||h<6))}catch(e){}
  const s=document.createElement('style');s.__pu=1;s.textContent=`html{background:${t?'#26343d':'#fdf8ea'}!important}body{opacity:0!important}`;document.head.appendChild(s);const x=()=>s.remove();setTimeout(x,4000);return x})();
const LID=ME.dataset.id||'',DOI=new URL(ME.src).search;/* ?v=… của thẻ pu-kit dùng luôn cho các file nạp thêm, để máy học sinh không giữ bản cũ */
/* ---------- tiếng bấm, tiếng chuông bài tự tạo bằng oscillator -> tiếng khu vườn ----------
   Bài học cũ mỗi bài một kiểu tiếng. Ở đây tắt tiếng oscillator của bài, nghe xem bài định kêu kiểu gì (một nốt, đi lên, đi xuống, cả khúc) rồi phát tiếng vườn tương ứng.
   Game (PU_GAMEMUSIC, bat-coc, san-moi, starters-gr, movers-sm) giữ tiếng riêng. Muốn một bài giữ tiếng riêng: <html data-amrieng>. */
(function(){const B=window.BaseAudioContext||window.AudioContext||window.webkitAudioContext;if(!B)return;const goc=B.prototype.createOscillator;
  const rieng=()=>window.PU_GAMEMUSIC||document.documentElement.hasAttribute('data-amrieng')||/\/(starters-gr|movers-sm|bat-coc|san-moi|starters-world|movers-world|flyers-world|ta6\/(game|quest))\//.test(location.pathname);
  let not=[],hen=0,truoc=0;
  const phat=()=>{hen=0;const n=not.sort((a,b)=>a.t-b.t);not=[];const luc=Date.now();
    /* bài vừa gọi PU.sfx, hoặc đang trong cùng một khúc nhạc thì thôi */
    if(luc-(window.PU&&PU.__sfx||0)<350||luc-truoc<(n.length<2?70:260))return;truoc=luc;
    const f=n.map(x=>x.f),dau=f[0],cuoi=f[f.length-1],bac=new Set(n.map(x=>Math.round(x.t*20))).size;
    snd(n.length<2?(dau<260?'no':'tap'):cuoi<dau*.97?'no':bac>=5?'win':bac<2?'pick':n.length>2?'ok':'pick')};
  B.prototype.createOscillator=function(){const o=goc.apply(this,arguments);if(rieng())return o;let f0=null;const c=this,q=o.frequency,dat=q.setValueAtTime.bind(q);
    q.setValueAtTime=(v,t)=>{if(f0===null)f0=v;return dat(v,t)};o.connect=d=>d;const chay=o.start.bind(o);
    o.start=t=>{not.push({f:f0===null?q.value:f0,t:Math.max(0,(t||0)-c.currentTime)});if(!hen)hen=setTimeout(phat,24);return chay(t)};return o};
  /* nút nào của bài bấm vào mà im re thì cũng có tiếng lách tách như ngoài trang chủ (trừ nút nghe) */
  document.addEventListener('click',e=>{if(rieng())return;const b=e.target.closest&&e.target.closest('button,summary,[role=button],[role=tab],.tab,.opt,.chip');if(!b||b.disabled||/🔊|📻|🎧|🎤|▶|🔁/u.test(b.textContent)||/say|speak|audio|spk|radio/i.test(b.className))return;const t=Date.now();setTimeout(()=>{if((window.PU&&PU.__sfx||0)<t-60)snd('tap')},60)},true)})();

const LOAD=(ME.dataset.load||'').split(',').map(s=>s.trim()).filter(Boolean);
const TOOLS=(ME.dataset.tools||'timer,random,board').split(',').map(s=>s.trim());
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loadScript=src=>new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=r;document.head.appendChild(s)});

/* ---------- âm thanh dùng chung (vuon.js, mùa Tết thêm tet.js) ---------- */
const T=()=>window.TET,VN=()=>window.VUON,snd=k=>{P.__sfx=Date.now();const v=VN();if(v)return v.sfx(k);const t=T();if(t)t.snd[k]()};
/* đồ Tết đang bật? (chị bật tắt ở bảng Đổi vườn) */
const coTet=()=>VN()?VN().tet:true;
/* ---------- nhạc nền: dùng chung pu-music.js (hộp nhạc hoặc YouTube + âm lượng) ---------- */
const muLabel=()=>window.PUM&&PUM.on()?'🎵 Nhạc: bật':'🔇 Nhạc: tắt';
const muSync=()=>document.querySelectorAll('.pu-mu').forEach(b=>{b.textContent=muLabel();b.setAttribute('aria-pressed',!!(window.PUM&&PUM.on()))});
function loadMusic(){return new Promise(r=>{if(window.PUM)return r();const x=document.createElement('script');x.src=ROOT+'pu-music.js'+DOI;x.onload=()=>r();x.onerror=()=>r();document.head.appendChild(x)})}
function musicP(){if(!window.PUM)return;const p=openPanel(`<button class="pu-px" data-x="close" aria-label="Đóng">✕</button><h3>🎶 Nhạc nền</h3>${PUM.panelHTML()}<div class="pu-row"><button class="pu-btn main" data-x="close">Xong · Đóng</button></div>`);PUM.bindPanel(p);p.addEventListener('click',e=>{if(e.target.closest('[data-x="close"]'))closePanel()})}
const SFX={
 tap(){snd('tap')},pick(){snd('pick')},warn(){snd('warn')},end(){snd('end')},
 ok(){snd('ok');lastOk=Date.now();lixi(18)},
 win(){snd('win');lastOk=Date.now();lixi(40)},
 no(){lastNo=Date.now();snd('no');goat()}
};
let lastOk=0,lastNo=0,lastTap=0,tapEl=null;

/* ---------- gửi dữ liệu về Google Sheet ---------- */
const CFG=()=>window.PU_CONFIG||{};
const DEFNAME=()=>CFG().defaultName||'Cục Dàng';
function lessonMeta(){const all=LS.get('pu-lessons-cache',null)||window.PU_LESSONS||[];return all.find(x=>x.id===LID)||(window.PU_LESSONS||[]).find(x=>x.id===LID)||{id:LID,ten:document.title,g:''}}
async function post(row){const url=CFG().scriptUrl;const q=LS.get('pu-queue',[]);q.push(row);
  if(!url){LS.set('pu-queue',q.slice(-300));return false}
  const keep=[];for(const r of q){try{await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'log',row:r}),keepalive:true})}catch(e){keep.push(r)}}
  LS.set('pu-queue',keep.slice(-300));return keep.length===0}
function row(type,extra){const m=lessonMeta();return Object.assign({t:new Date().toISOString(),ten:P.name,id:LID,bai:m.ten||document.title,khoi:m.g!=null?m.g:'',loai:type,che_do:P.mode==='group'?'Cả lớp':'Cá nhân'},extra||{})}

/* ---------- bài được giao riêng (giao/?b=…) ----------
   Trang giao/ mở bài này trong khung, đặt window.PU_GIAO={id:mã bài,name,cls}: vào thẳng bằng tên của bé, không khoá,
   không hỏi lớp, không có thanh công cụ và nút Trang chủ. */
const GIAO=(()=>{try{const g=window.parent!==window&&window.parent.PU_GIAO;return g&&g.id===LID?g:null}catch(e){return null}})();

/* ---------- trạng thái ---------- */
const P=window.PU={music:v=>window.PUM&&(v===undefined?PUM.toggle():PUM.set(!!v)),name:'',mode:'solo',roster:[],cls:'',start:Date.now(),__sfx:0,sfx:k=>{P.__sfx=Date.now();try{SFX[k]&&SFX[k]()}catch(e){}},
  report(score){return post(row('Nộp bài',score))},call:n=>n||(P.mode==='group'?'cả lớp':P.name)||DEFNAME(),
  saveRoster(r){P.roster.splice(0,P.roster.length,...r);LS.set('pu-roster',P.roster.slice());if(P.mode==='group'&&P.cls)LS.set('pu-roster-'+P.cls,P.roster.slice());try{sessionStorage.setItem('pu-session',JSON.stringify({name:P.name,mode:P.mode,roster:P.roster.slice(),cls:P.cls}))}catch(e){}openMark()}};
/* nhớ tiến độ theo lớp: mỗi bài ghi danh sách lớp đang học dở (pu-open-<mã bài>) cho tới khi cô bấm 🏁 Kết thúc bài */
const OPK=()=>'pu-open-'+LID;
function openMark(){if(!P.cls)return;const o=LS.get(OPK(),{});o[P.cls]={mode:P.mode,name:P.name,roster:P.roster.slice(),t:Date.now()};LS.set(OPK(),o)}
function endLesson(){try{window.PU_ENDLESSON&&window.PU_ENDLESSON()}catch(e){}
  const o=LS.get(OPK(),{});delete o[P.cls];LS.set(OPK(),o);
  try{localStorage.removeItem(TK);localStorage.removeItem('pu-timer-'+LID)}catch(e){}
  try{inkWipe()}catch(e){}try{sessionStorage.removeItem('pu-session')}catch(e){}}
P.endLesson=endLesson;

/* ---------- giao diện ---------- */
const CSS=`
.pu-px{position:sticky;top:0;float:right;width:40px;height:40px;margin:-6px -6px 0 8px;border:2.5px solid #4a1407;border-radius:50%;background:#fff;font-weight:900;font-size:18px;cursor:pointer;z-index:2}
.pu-px:hover{background:#c8161d;color:#fff}

.pu-fab{position:fixed;left:0;top:0;z-index:2147483200;transform-origin:0 0;min-height:52px;padding:10px 22px;border:3px solid #4a1407;border-radius:999px;background:#c8161d;color:#ffdf7a;font:900 18px/1 "Be Vietnam Pro",system-ui,sans-serif;box-shadow:3px 3px 0 #4a1407;cursor:pointer;white-space:nowrap;touch-action:manipulation}
.pu-fab:active{translate:2px 2px;box-shadow:1px 1px 0 #4a1407}

.pu,.pu *{box-sizing:border-box;font-family:"Be Vietnam Pro",system-ui,sans-serif}
.pu-ov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(31,90,38,.55);backdrop-filter:blur(4px)}
.pu-card{width:min(520px,100%);max-height:92vh;overflow:auto;background:#fff;color:#4a1407;border:3px solid #4a1407;border-radius:22px;box-shadow:8px 8px 0 #4a1407;padding:22px}
.pu-card h2{margin:0;font:400 clamp(24px,3.6vw,32px)/1.2 "Paytone One","Be Vietnam Pro";letter-spacing:-.02em}
.pu-card .pu-x{font:400 36px/1.1 "Great Vibes",cursive;color:#c8161d;margin:0 0 6px}
.pu-ov.pu-tet{background:#cfe6d6;backdrop-filter:none}.pu-canh{position:absolute;inset:0;overflow:hidden}.pu-ov .pu-card{position:relative;z-index:2}.pu-ov .pu-dv{position:absolute;right:16px;top:16px;z-index:3}.pu-ic svg{width:92px;height:92px;display:block;overflow:visible}
.pu-dai{position:relative;display:block;height:clamp(160px,28vh,250px);overflow:hidden;background:#cfe6d6}.pu-dai .pu-canh{--cao:clamp(160px,28vh,250px)}.pu-dai .pu-btn{position:absolute;right:16px;top:14px;z-index:2}.pu-dai::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:34px;background:var(--pv-nen);clip-path:ellipse(62% 100% at 50% 100%);pointer-events:none}
.pu-nen{position:fixed;inset:0;z-index:-1;pointer-events:none;background:center/cover no-repeat}.pu-nen::after{content:"";position:absolute;inset:0;background:var(--pv-nen);opacity:.76}
.pu-dat{position:relative;line-height:0;pointer-events:none;overflow:hidden}html[data-dem="1"] .pu-dat svg{filter:brightness(.5) saturate(.85)}.pu-dat svg{width:100%;height:clamp(70px,9vw,120px);display:block}
@media print{.pu-nen,.pu-dat,.pu-dai,.pu-dock,.pu-lights,.pu-snow,.pu-la{display:none!important}}
.pu-card p{margin:8px 0;color:#4d5a4f;font-size:15px}
.pu-in{width:100%;min-height:54px;border:3px solid #4a1407;border-radius:14px;padding:8px 16px;font-size:20px;font-weight:800;margin:12px 0}
.pu-ta{width:100%;min-height:180px;border:3px solid #4a1407;border-radius:14px;padding:10px 14px;font-size:16px;font-weight:600;line-height:1.5}
.pu-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:8px 18px;border:3px solid #4a1407;border-radius:14px;background:#fff;color:#4a1407;font-weight:900;font-size:15px;cursor:pointer;box-shadow:3px 3px 0 #4a1407}
.pu-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #4a1407}
.pu-btn.main{background:#1f5a26;color:#fff}.pu-btn.lime{background:#ffdf7a}.pu-btn.red{background:#c8161d;color:#fff}
.pu-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}
.pu-two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.pu-pick{display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px 10px;border:3px solid #4a1407;border-radius:18px;background:#fff;cursor:pointer;box-shadow:4px 4px 0 #4a1407;text-align:center;width:100%}
.pu-pick:hover{background:#ffdf7a;transform:translate(-2px,-2px);box-shadow:6px 6px 0 #4a1407}
.pu-pick b{font:400 21px/1.2 "Paytone One","Be Vietnam Pro"}.pu-pick small{font-size:13px;color:#4d5a4f;font-weight:600}
.pu-ic{font-size:40px;line-height:1}
.pu-cont{flex-direction:row;justify-content:space-between;background:#ffdf7a;padding:12px 16px;margin-top:6px}.pu-cont b{font-size:17px}
.pu-open{margin:4px 0 10px;padding:10px 12px;border:2.5px dashed #c8161d;border-radius:16px;background:#fff3c4}.pu-open small{font-weight:600;opacity:.75}.pu-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.pu-chips .pu-cont{flex:1 1 180px;margin:0}.pu-cc{padding:4px 12px;border:2px solid #4a1407;border-radius:999px;background:#ffdf7a;font-weight:800;cursor:pointer}.pu-dock .pu-end{background:#2f7a34;color:#fff}
.pu-cnt{font-weight:800;color:#4d5a4f;font-size:14px}
@media(max-width:480px){.pu-two{grid-template-columns:1fr}}
.pu-link{background:none;border:0;color:#1f5a26;font-weight:800;text-decoration:underline;cursor:pointer;font-size:14px;padding:6px 0}
.pu-dock{position:fixed;left:12px;bottom:12px;z-index:2147482000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100vw - 24px)}
.pu-dock button{min-height:42px;padding:6px 12px;border:2.5px solid #4a1407;border-radius:999px;background:#fff;color:#4a1407;font-weight:800;font-size:13.5px;cursor:pointer;box-shadow:2px 2px 0 #4a1407}
.pu-dock .pu-me{background:#ffdf7a}.pu-dock .pu-fl{background:#ffdf7a}.pu-dock .pu-mu[aria-pressed="true"]{background:#ffdf7a}.pu-dock .pu-tg{background:#1f5a26;color:#fff}
.pu-dock.min button:not(.pu-tg){display:none}
.pu-panel{position:fixed;left:12px;bottom:66px;z-index:2147482500;width:min(380px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:#fff;color:#4a1407;border:3px solid #4a1407;border-radius:18px;box-shadow:6px 6px 0 #4a1407;padding:16px}
.pu-panel h3{margin:0 0 8px;font:900 italic 20px/1.1 "Be Vietnam Pro"}
.pu-clock{position:fixed;top:12px;right:12px;z-index:2147482000;border:3px solid #4a1407;border-radius:16px;background:#1f5a26;color:#ffdf7a;padding:6px 16px;font:900 italic 34px/1 "Be Vietnam Pro";box-shadow:4px 4px 0 #4a1407;cursor:pointer}
.pu-clock.warn{background:#c8161d;color:#fff;animation:pu-bl 1s infinite}
@keyframes pu-bl{50%{transform:scale(1.06)}}
.pu-big{font:900 italic clamp(36px,8vw,72px)/1.05 "Be Vietnam Pro";text-align:center;margin:14px 0;color:#c8161d;word-break:break-word}
.pu-names{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.pu-names span{border:2px solid #4a1407;border-radius:999px;padding:2px 10px;font-weight:700;font-size:13px;cursor:pointer}
.pu-names span.done{background:#ffdf7a}.pu-names span.off{opacity:.35;text-decoration:line-through}
.pu-panel.wide{width:min(560px,calc(100vw - 24px));max-height:78vh}
.pu-lb{display:grid;gap:6px;margin:6px 0}
.pu-li{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(40px,1fr) 38px 40px 38px auto;align-items:center;gap:6px;padding:4px 6px;border:2px solid #4a1407;border-radius:12px;background:#fff}
.pu-li.cur{background:#ffdf7a;outline:3px solid #c8161d}.pu-li.off{opacity:.4}
.pu-nm{border:0;background:none;text-align:left;font-weight:800;font-size:15px;cursor:pointer;padding:6px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pu-bar{height:10px;border-radius:99px;background:#fff8de;overflow:hidden}.pu-bar i{display:block;height:100%;background:#2f7a34;border-radius:99px}
.pu-pm{width:38px;height:38px;border:2.5px solid #4a1407;border-radius:10px;background:#ffe6da;font:900 20px/1 "Be Vietnam Pro";cursor:pointer}.pu-pm.plus{background:#ffdf7a}
.pu-pt{text-align:center;font:900 italic 20px/1 "Be Vietnam Pro"}
.pu-off{border:0;background:none;color:#4d5a4f;font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline}
.pu-dock .pu-hot{background:#c8161d;color:#fff}
.pu-call{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483050;background:#fff;border:4px solid #4a1407;border-radius:26px;box-shadow:10px 10px 0 #4a1407;padding:20px 40px;text-align:center;cursor:pointer}
.pu-call small{display:block;font:400 22px/1.2 "Paytone One",sans-serif;color:#2f7a34}
.pu-call b{display:block;font:900 italic clamp(44px,8vw,96px)/1.05 "Be Vietnam Pro";color:#c8161d}
.pu-call.pop{animation:pu-pop .35s ease-out}@keyframes pu-pop{from{transform:translate(-50%,-50%) scale(.6)}}
@media(max-width:480px){.pu-li{grid-template-columns:minmax(0,1fr) 34px 34px 34px;}.pu-bar,.pu-off{display:none}}
.pu-lights{position:fixed;top:0;left:0;right:0;height:15px;z-index:2147481000;pointer-events:none;display:flex;justify-content:space-between;padding:0 6px;border-top:2px solid #ffc21a;overflow:hidden}
.pu-lights svg{width:12px;height:15px;flex:none;transform-origin:50% 0;animation:pu-du 4s ease-in-out infinite alternate}.pu-lights svg:nth-child(2n){animation-delay:-2s}
@keyframes pu-du{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.pu-la{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:900}.pu-la i{position:absolute;top:0;animation:puLa var(--t) var(--d) linear infinite}.pu-la .ne{display:block}.pu-la svg{display:block;overflow:visible;margin-left:-14px;animation:puLac var(--s) ease-in-out infinite alternate}
@keyframes puLa{from{transform:translate(0,-50px)}to{transform:translate(var(--x),calc(100vh + 50px))}}@keyframes puLac{from{transform:translateX(calc(0px - var(--l))) rotate(-50deg)}to{transform:translateX(var(--l)) rotate(65deg)}}
.pu-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147480500}
@media (prefers-reduced-motion:reduce){.pu-lights svg{animation:none}}
.pu-ink{position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147481800;pointer-events:none;touch-action:none}
.pu-ink.draw{pointer-events:auto;cursor:crosshair}
.pu-ink.white{background:#fff}
.pu-ink.draw.tx{cursor:text}
.pu-txmv{position:fixed;z-index:2147482760;width:30px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#1f5a26;color:#fff;font:700 17px system-ui,sans-serif;cursor:move;touch-action:none;box-shadow:0 2px 8px rgba(0,0,0,.25);user-select:none}
.pu-bbar .txo{display:none}.pu-bbar.txm .txo{display:inline-flex}.pu-bbar.txm .sz{display:none}.pu-bbar button.txo{min-width:32px;padding:3px 6px}
.pu-bbar .fsv{align-items:center;justify-content:center;min-width:34px;height:38px;border-radius:10px;background:#fffbe9;color:#4a1407;font:800 14px system-ui,sans-serif}
.pu-txed{position:fixed;z-index:2147482750;min-width:160px;min-height:1.4em;margin:0;padding:2px 6px;border:2px dashed currentColor;border-radius:8px;background:rgba(255,255,255,.72);font-family:"Be Vietnam Pro",system-ui,sans-serif;line-height:1.3;resize:none;overflow:hidden;outline:none;white-space:pre;box-shadow:0 4px 14px rgba(0,0,0,.12)}
.pu-board{position:fixed;left:0;right:0;bottom:62px;z-index:2147482800;display:flex;justify-content:center;pointer-events:none;padding:0 8px}
.pu-board.top{bottom:auto;top:22px}
.pu-bbar{pointer-events:auto;display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:center;max-width:100%;padding:5px 7px;background:#1f5a26;border:3px solid #4a1407;border-radius:18px;box-shadow:4px 4px 0 #4a1407}
.pu-bbar button{display:inline-flex;align-items:center;justify-content:center;gap:3px;line-height:1;margin:0;min-height:38px;min-width:38px;padding:3px 8px;border:2.5px solid #4a1407;border-radius:12px;background:#fff;color:#4a1407;font-weight:800;font-size:13.5px;cursor:pointer;touch-action:manipulation;white-space:nowrap}
.pu-bbar button.on{outline:3px solid #ffdf7a;outline-offset:1px;background:#ffdf7a}
.pu-bbar .sw{width:34px;min-width:34px;padding:0}.pu-bbar .sw.on{outline-color:#fff}
.pu-bbar .mode{background:#c8161d;color:#fff;min-width:112px}
.pu-bbar .mode.int{background:#c9f56b;color:#4a1407}
.pu-bbar .cl{background:#ffdf7a}
.pu-bbar i{width:1px;align-self:stretch;margin:4px 1px;background:#ffdf7a;opacity:.35}
.pu-notes{position:fixed;right:12px;top:70px;z-index:2147482700;width:min(360px,40vw);height:50vh;border:3px solid #4a1407;border-radius:16px;background:#fff3c4;padding:12px;font:600 20px/1.5 "Be Vietnam Pro";resize:both;box-shadow:5px 5px 0 #4a1407}
.pu-toast{pointer-events:none;position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483100;background:#4a1407;color:#ffdf7a;border-radius:999px;padding:10px 20px;font-weight:900;box-shadow:0 6px 20px rgba(74,20,7,.25)}
@media(max-width:600px){.pu-notes{width:calc(100% - 24px);height:40%;top:auto;bottom:12px}.pu-dock button{padding:6px 10px;font-size:12.5px}}
`;
function mount(){
  if(!document.getElementById('pu-font')){const l=document.createElement('link');l.id='pu-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,600;0,800;0,900;1,900&family=Great+Vibes&family=Paytone+One&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=VN()?MAU.ngay(CSS):CSS;document.head.appendChild(st);
}
const el=(h)=>{const d=document.createElement('div');d.className='pu';d.innerHTML=h;document.body.appendChild(d);return d};
let toastT;function toast(t){let d=document.querySelector('.pu-toast');if(!d){d=document.createElement('div');d.className='pu pu-toast';document.body.appendChild(d)}d.textContent=t;d.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>d.style.display='none',2600)}
P.toast=toast;


/* ---------- hoa lá rơi nhẹ suốt lúc làm bài (chị dặn 1/1/2027: trong bài cũng phải rơi như trang chủ) ----------
   Phần lớn rơi ở hai mép màn hình; chiếc nào đi ngang giữa bài thì nhỏ và mờ để không che chữ. Nhiều / ít / tắt theo lựa chọn ở Giáo viên → Khu vườn & nhạc;
   từng máy tắt được ở nút tên góc dưới trái (pu-la-roi). Bài có cảnh riêng (data-novuon), game và bài giao riêng thì không có. */
let laDau='';
function laRoi(){const D=document.documentElement,v=VN(),cu=document.querySelector('.pu-la');
  if(GIAO||!v||!window.VUON_ROI||!toneOn()||window.PU_GAMEMUSIC||D.hasAttribute('data-novuon')||matchMedia('(prefers-reduced-motion: reduce)').matches){cu&&cu.remove();return}
  const on=LS.get('pu-la-roi',true),muc=v.st.roi;if(muc!=='off'){P.snow=x=>{LS.set('pu-la-roi',x==null?!LS.get('pu-la-roi',true):x);laRoi()};P.snowOn=()=>LS.get('pu-la-roi',true)}
  const hep=innerWidth<700,n=!on||muc==='off'?0:Math.round((hep?12:24)*(muc==='few'?.45:1)),dau=[v.st.v,n,hep].join();if(cu&&laDau===dau)return;laDau=dau;cu&&cu.remove();if(!n)return;
  const R=(a,b)=>a+Math.random()*(b-a),d=document.createElement('div');d.className='pu pu-la';d.setAttribute('aria-hidden','true');
  d.innerHTML=Array.from({length:n},(_,i)=>{const giua=i%3===2,x=giua?R(14,86):i%3?R(hep?93:94,99):R(1,6),t=R(13,22);
    return `<i style="left:${x.toFixed(1)}%;--t:${t.toFixed(1)}s;--d:-${R(0,t).toFixed(1)}s;--x:${R(-26,26).toFixed(0)}px;opacity:${giua?.5:.95}"><b class="ne"><svg viewBox="-20 -20 40 40" style="width:${(hep?R(22,30):giua?R(24,32):R(36,54)).toFixed(0)}px;--s:${R(3.4,5.6).toFixed(1)}s;--l:${R(14,30).toFixed(0)}px">${VUON_ROI.mot()}</svg></b></i>`}).join('');
  document.body.appendChild(d)}
addEventListener('resize',()=>{clearTimeout(laRoi.h);laRoi.h=setTimeout(()=>{if(document.querySelector('.pu-la'))laRoi()},400)});
/* ---------- trang trí Tết chung: dây hoa mai treo + hoa mai rơi ---------- */
function tetDeco(){const t=T();if(!t)return;
  if(!coTet()){document.querySelectorAll('.pu-lights,.pu-snow').forEach(e=>e.remove());P.snow=null;laRoi();return}document.querySelectorAll('.pu-la').forEach(e=>e.remove());if(document.querySelector('.pu-snow'))return;
  if(!document.querySelector('.pu-lights')){const l=document.createElement('div');l.className='pu pu-lights';l.setAttribute('aria-hidden','true');const n=Math.max(8,Math.round(innerWidth/44));
    l.innerHTML=Array.from({length:n},(_,i)=>`<svg viewBox="0 0 40 50"><path d="M20 0V12" stroke="#e39a00" stroke-width="3"/>${i%4===3?t.U('den',7,0,26,48):t.U('mai',2,10,36,36)}</svg>`).join('');document.body.appendChild(l)}
  let on=LS.get('pu-snow-lesson',!document.querySelector('[class*="snow"],[id*="snow"]'));
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)on=false;
  const cv=document.createElement('canvas');cv.className='pu pu-snow';document.body.appendChild(cv);const r=t.rain(cv,{n:on?14:0});
  P.snow=v=>{on=v==null?!on:v;LS.set('pu-snow-lesson',on);r.set(on?14:0);return on};P.snowOn=()=>on;
}


/* ---------- bỏ tên HS cũ: thay bằng tên HS đang học (hoặc "các em" khi lớp đông) ---------- */
const OLDN=['Phạm Quỳnh Anh','Mỹ Hương & Gia Hân','Gia Hân & Mỹ Hương','Mỹ Hương và Gia Hân','Quỳnh Anh','Minh Quân','An Tường','Mỹ Hương','Gia Hân','Kỳ Phương','Minh Khôi','Quân','Tường','Hương','Hân'];
function nameSwap(){ if(document.documentElement.dataset.noswap)return;
  const keep=[P.name,...P.roster].filter(Boolean);
  const list=OLDN.filter(n=>!keep.some(k=>k.includes(n)||n.includes(k)));if(!list.length)return;
  const to=P.mode==='group'?'các em':P.name;
  const rx=new RegExp('(?<!\\p{L})(?:'+list.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?!\\p{L})','gu');
  const skip=el=>!el||el.closest('.pu,script,style,textarea,input,select,[contenteditable]');
  const fixT=t=>{if(rx.test(t.data)&&!skip(t.parentElement)){rx.lastIndex=0;t.data=t.data.replace(rx,to)}rx.lastIndex=0};
  const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const a=[];while(n=w.nextNode())a.push(n);a.forEach(fixT)};
  fix(document.body);document.title=document.title.replace(rx,to);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fixT(m.target);else m.addedNodes.forEach(n=>{if(n.nodeType===3)fixT(n);else if(n.nodeType===1&&!n.closest('.pu'))fix(n)})}}).observe(document.body,{childList:true,subtree:true,characterData:true});
}

/* Lời chào và biểu tượng Tết viết sẵn trong bài: tắt đồ Tết thì đổi thành lời chào khu vườn, bật lại thì trả về như cũ */
function chuTet(){ if(!VN())return;const goc=new WeakMap(),D=[[/Chúc [Mm]ừng [Nn]ăm [Mm]ới/g,'Chào mừng'],[/🐐/gu,'🌻'],[/hoa mai/g,'hoa'],[/Tết Review/g,'Garden Review']],CO=/Chúc [Mm]ừng [Nn]ăm [Mm]ới|🐐|hoa mai|Tết Review/u;
  const mot=t=>{const cu=goc.get(t);if(cu&&t.data===cu[1])t.data=cu[0];if(!CO.test(t.data)||coTet()||!t.parentElement||t.parentElement.closest('.pu,script,style,textarea'))return;const g=t.data;let m=g;for(const[a,b]of D)m=m.replace(a,b);goc.set(t,[g,m]);t.data=m};
  const het=r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),a=[];let n;while(n=w.nextNode())a.push(n);a.forEach(mot)};
  het(document.body);VN().onChange(()=>het(document.body));
  new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>n.nodeType===3?mot(n):n.nodeType===1&&het(n))}).observe(document.body,{childList:true,subtree:true});
}

/* ---------- cổng vào bài: Lớp đông / Lớp 1 học sinh ---------- */
const rosterKey=()=>'pu-roster';
const SS={get(k,d){try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function gate(){return new Promise(done=>{
  if(GIAO){P.name=GIAO.name;P.mode='solo';P.roster=[GIAO.name];P.cls=GIAO.cls;window.PU_STUDENT=GIAO.name;window.PU_MODE='solo';window.PU_ROSTER=[GIAO.name];window.PU_CLASS=GIAO.cls;return done()}
  const m=lessonMeta();const last=LS.get('pu-name','');const sess=SS.get('pu-session',null);
  const fin=(name,mode,roster,cls)=>{cls=String(cls||(mode==='solo'?name:'Lớp đông')).trim();P.name=name;P.mode=mode;P.roster=roster;P.cls=cls;window.PU_STUDENT=name;window.PU_MODE=mode;window.PU_ROSTER=roster;window.PU_CLASS=cls;SS.set('pu-session',{name,mode,roster,cls});openMark();boCanh&&boCanh();box.remove();SFX.pick();done()};let boCanh=null;
  const open=Object.entries(LS.get(OPK(),{})).sort((a,b)=>b[1].t-a[1].t);const clsL=LS.get('pu-classes',[]);
  const ago=t=>{const d=Math.round((Date.now()-t)/864e5);return d<1?'hôm nay':d===1?'hôm qua':d+' ngày trước'};
  const box=el(`<div class="pu-ov${VN()?' pu-tet':''}">${VN()?'<div class="pu-canh"></div>':''}<div class="pu-card">
   <p class="pu-x">${coTet()?'Chúc Mừng Năm Mới!':'Welcome to the garden!'}</p><h2>${esc(m.ten||document.title)}</h2>
   <div id="puS1"><p>Hôm nay cô dạy lớp nào?</p>
    ${open.length?`<div class="pu-open"><b>📌 Đang học dở bài này</b> <small>(bấm để vào lại đúng chỗ đang học)</small><div class="pu-chips">${open.map(([c,v],i)=>`<button class="pu-pick pu-cont" data-k="op" data-i="${i}"><b>${v.mode==='group'?'👨‍👩‍👧‍👦 ':'⭐ '}${esc(c)}</b><small>${v.mode==='group'?v.roster.length+' HS · ':''}${ago(v.t)}</small></button>`).join('')}</div></div>`:''}
    ${sess&&!open.some(([c])=>c===sess.cls)?`<button class="pu-pick pu-cont" data-k="cont"><b>Tiếp tục như bài trước</b><small>${sess.mode==='group'?esc(sess.cls||'Lớp đông')+' · '+sess.roster.length+' học sinh':'Lớp 1 học sinh · '+esc(sess.name)}</small></button>`:''}
    <div class="pu-two"><button class="pu-pick" data-k="group"><span class="pu-ic">${VN()?VN().chau(8):'👨‍👩‍👧‍👦'}</span><b>Lớp đông</b><small>Cô nhập tên HS hôm nay · random · thi đua</small></button>
    <button class="pu-pick" data-k="solo"><span class="pu-ic">${VN()?VN().chau(7):'⭐'}</span><b>Lớp 1 học sinh</b><small>Nhập tên em đó · nộp bài cho cô</small></button></div></div>
   <div id="puS2" style="display:none"><p>Tên của em là gì?</p>
    <input class="pu-in" id="puName" maxlength="40" placeholder="Tên học sinh…" value="${esc(last)}" autocomplete="off">
    <div class="pu-row"><button class="pu-btn main" id="puGo">Vào làm bài →</button><button class="pu-link" data-k="back">← Quay lại</button></div>
    <button class="pu-link" id="puAnon">Không nhập tên (gọi là ${esc(DEFNAME())})</button></div>
   <div id="puS3" style="display:none"><p>Tên lớp <small>(máy nhớ tiến độ riêng từng lớp)</small></p>
    <input class="pu-in" id="puCls" maxlength="30" placeholder="VD: 9A2, Lớp tối T3…" autocomplete="off" list="puClsL"><datalist id="puClsL">${clsL.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
    ${clsL.length?`<div class="pu-chips">${clsL.slice(0,12).map(c=>`<button class="pu-link pu-cc" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}
    <p>Danh sách học sinh: mỗi dòng một tên, thêm bớt thoải mái.</p>
    <textarea class="pu-ta" id="puRoster" placeholder="Nguyễn Văn An&#10;Trần Bảo Ngọc&#10;…"></textarea>
    <div class="pu-row"><button class="pu-btn lime" id="puGroupGo">Bắt đầu cả lớp →</button><button class="pu-link" data-k="back">← Quay lại</button><span id="puCnt" class="pu-cnt"></span></div></div>
  </div></div>`);
  if(VN()){boCanh=VN().canh(box.querySelector('.pu-canh'))}
  const $b=s=>box.querySelector(s),show=n=>['puS1','puS2','puS3'].forEach((id,i)=>$b('#'+id).style.display=i===n?'block':'none');
  const inp=$b('#puName'),ta=$b('#puRoster');
  const cnt=()=>{$b('#puCnt').textContent=ta.value.split('\n').filter(x=>x.trim()).length+' học sinh'};ta.oninput=cnt;
  box.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(!k)return;const v=k.dataset.k;SFX.tap();
    if(v==='cont')fin(sess.name,sess.mode,sess.roster,sess.cls);
    else if(v==='op'){const [c,o]=open[+k.dataset.i];const r=o.mode==='group'?(LS.get('pu-roster-'+c,null)||o.roster):o.roster;fin(o.name,o.mode,r,c)}
    else if(v==='solo'){show(1);setTimeout(()=>inp.focus(),30)}
    else if(v==='group'){show(2);ta.value=LS.get(rosterKey(),[]).join('\n');cnt();setTimeout(()=>$b('#puCls').focus(),30)}
    else if(v==='back')show(0)});
  $b('#puGo').onclick=()=>{const n=inp.value.trim().replace(/\s+/g,' ');if(!n){inp.focus();inp.style.borderColor='#e63946';return}LS.set('pu-name',n);fin(n,'solo',[n])};
  inp.onkeydown=e=>{if(e.key==='Enter')$b('#puGo').click()};
  $b('#puAnon').onclick=()=>fin(DEFNAME(),'solo',[DEFNAME()]);
  const ci=$b('#puCls');const loadCls=()=>{const r=LS.get('pu-roster-'+ci.value.trim(),null);if(r){ta.value=r.join('\n');cnt()}};ci.oninput=loadCls;ci.onchange=loadCls;
  box.addEventListener('click',e=>{const c=e.target.closest('.pu-cc');if(!c)return;ci.value=c.dataset.c;loadCls();ta.focus()});
  $b('#puGroupGo').onclick=()=>{const r=[...new Set(ta.value.split('\n').map(s=>s.trim().replace(/\s+/g,' ')).filter(Boolean))];if(!r.length){ta.focus();return}
    const c=ci.value.trim().replace(/\s+/g,' ')||'Lớp đông';LS.set(rosterKey(),r);LS.set('pu-roster-'+c,r);LS.set('pu-classes',[c].concat(LS.get('pu-classes',[]).filter(x=>x!==c)).slice(0,30));fin('Lớp đông','group',r,c)};
})}

/* ---------- thanh công cụ ---------- */
let panel=null;const closePanel=()=>{if(panel){(panel.parentNode||panel).remove();panel=null}};
document.addEventListener('pointerdown',e=>{if(!panel)return;const t=e.target;if(panel.contains(t)||(t.closest&&t.closest('.pu-dock,.pu-fab')))return;closePanel()},true);
function openPanel(h){closePanel();panel=el(`<div class="pu-panel">${h}</div>`).firstElementChild;return panel}
function dock(){
  const b=[`<button class="pu-tg" data-a="min" title="Thu gọn">≡</button>`,`<button class="pu-me" data-a="me">${esc(P.mode==='group'?(P.cls&&P.cls!=='Lớp đông'?P.cls:'Lớp đông')+' · '+P.roster.length+' HS':P.name)}</button>`];
  if(TOOLS.includes('timer'))b.push('<button data-a="timer">Đồng hồ</button>');
  if(TOOLS.includes('random')&&P.mode==='group')b.push('<button data-a="random" class="pu-hot">Thi đua · Random</button>');
  if(TOOLS.includes('board'))b.push('<button data-a="board">Bảng ghi chú</button>');
  if(!window.PU_GAMEMUSIC)b.push(`<button data-a="music" class="pu-mu" title="Nhạc nền: bật/tắt, YouTube, âm lượng">${muLabel()}</button>`);
  if(lessonFiles().length)b.push(`<button data-a="files" class="pu-fl">📥 Tài liệu (${lessonFiles().length})</button>`);
  b.push('<button data-a="submit">Nộp bài</button>');if(window.PU_ENDLESSON)b.push('<button data-a="end" class="pu-end" title="Kết thúc bài: xoá tiến độ đã nhớ của lớp này">🏁 Kết thúc bài</button>');b.push(`<button data-a="home">Trang chủ</button>`);
  /* 25/12: trang game (PU_GAMEMUSIC) để chữ tiếng Anh */
  if(window.PU_GAMEMUSIC){const EN={'Đồng hồ':'Timer','Bảng ghi chú':'Notes','Nộp bài':'Submit','Trang chủ':'Home','Thi đua · Random':'Points · Random','🏁 Kết thúc bài':'🏁 End game'};for(let i=0;i<b.length;i++)b[i]=b[i].replace(/>([^<>]+)<\/button>$/,(m,t)=>'>'+(EN[t]||t)+'</button>')}
  const d=el(`<div class="pu-dock">${b.join('')}</div>`).firstElementChild;
  d.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;SFX.tap();const k=a.dataset.a;
    if(k==='min'){d.classList.toggle('min');closePanel()}
    else if(k==='music')musicP()
    else if(k==='files')filesP()
    else if(k==='me')meP();else if(k==='timer')timerP();else if(k==='random')classP();else if(k==='board')board();else if(k==='submit')submit();else if(k==='end')endP();
    else if(k==='home')leaveAsk(()=>{location.href=ROOT+'index.html'})});
}
/* tài liệu tải về (file mềm cô tải lên ở trang chủ → Giáo viên → Sửa tên & phân loại → 📎) */
let FRESH=null;
function lessonFiles(){const f=(FRESH||lessonMeta()).files;return Array.isArray(f)?f.filter(x=>x&&x.u):[]}
const FIC=n=>{const x=(String(n).split('.').pop()||'').toLowerCase();return /pdf/.test(x)?'📕':/docx?|odt/.test(x)?'📘':/xlsx?|csv/.test(x)?'📗':/pptx?/.test(x)?'📙':/png|jpe?g|gif|webp/.test(x)?'🖼️':/mp3|m4a|wav/.test(x)?'🎧':'📄'};
function filesP(){const fs=lessonFiles();const p=openPanel(`<h3>📥 Tài liệu tải về</h3>${fs.map(f=>`<div class="pu-row" style="align-items:center;flex-wrap:nowrap"><span style="font-size:22px">${FIC(f.n)}</span><b style="flex:1;overflow-wrap:anywhere">${esc(f.n)}</b><a class="pu-btn main" style="text-decoration:none" href="${esc(f.u)}" target="_blank" rel="noopener">Tải về</a></div>`).join('')}<div class="pu-row"><button class="pu-btn" data-x="close">Đóng</button></div>`);
  p.onclick=e=>{if(e.target.closest('[data-x]'))closePanel()}}
async function freshFiles(){if(!LID||!window.CHUNG)return;try{const j=await CHUNG.tai();if(!j)return;const m=(j.lessons||[]).find(x=>x.id===LID);if(!m)return;FRESH=m;
  const d=document.querySelector('.pu-dock');if(!d)return;let b=d.querySelector('.pu-fl');const n=lessonFiles().length;
  if(!n){if(b)b.remove();return}if(!b){b=document.createElement('button');b.dataset.a='files';b.className='pu-fl';const sub=d.querySelector('[data-a="submit"]');d.insertBefore(b,sub)}b.textContent='📥 Tài liệu ('+n+')'}catch(e){}}
function meP(){const p=openPanel(`<h3>${P.mode==='group'?'Cả lớp đang làm':'Xin chào '+esc(P.name)+'!'}</h3><p>Bài: ${esc(lessonMeta().ten||'')}</p><div class="pu-row"><button class="pu-btn" data-x="change">Đổi tên / chế độ</button>${P.snow?`<button class="pu-btn" data-x="snow">${P.snowOn()?'🍃 Tắt hoa lá rơi':'🍃 Bật hoa lá rơi'}</button>`:''}<button class="pu-btn" data-x="santa">${coTet()?(goatOn()?'🐐 Tắt chú dê khi sai':'🐐 Bật chú dê khi sai'):(goatOn()?'😜 Tắt trò trêu khi sai':'😜 Bật trò trêu khi sai')}</button><button class="pu-btn" data-x="lixi">${coTet()?(lixiOn()?'🧧 Tắt tiền rơi khi đúng':'🧧 Bật tiền rơi khi đúng'):(lixiOn()?'🌸 Tắt cánh hoa khi đúng':'🌸 Bật cánh hoa khi đúng')}</button><button class="pu-btn" data-x="close">Đóng</button></div>`);
  p.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;if(x.dataset.x==='change'){try{sessionStorage.removeItem('pu-session')}catch(e){}location.reload()}else if(x.dataset.x==='snow'){P.snow();meP()}else if(x.dataset.x==='santa'){LS.set('pu-santa',!goatOn());if(goatOn())goat();meP()}else if(x.dataset.x==='lixi'){LS.set('pu-lixi',!lixiOn());if(lixiOn())lixi(24);meP()}else closePanel()}}

/* đồng hồ */
const TM=LS.get('pu-timer-'+LID,{dur:600,left:600,end:null});let tmI=null,clockEl=null;
const fmt=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const left=()=>TM.end?(TM.end-Date.now())/1000:TM.left;
function tick(){const l=left();if(!clockEl){clockEl=el('<div class="pu-clock" title="Bấm để mở đồng hồ"></div>').firstElementChild;clockEl.onclick=timerP;clockEl.innerHTML='<b></b>';clockEl._bo=VN()?VN().bo(clockEl):null}
  clockEl.querySelector('b').textContent=fmt(l);if(clockEl._bo)clockEl._bo.set(TM.dur?l/TM.dur:1);clockEl.classList.toggle('warn',TM.end&&l<=60);const d=document.getElementById('puTd');if(d)d.textContent=fmt(l);
  if(TM.end&&l<=0){TM.end=null;TM.left=0;LS.set('pu-timer-'+LID,TM);clearInterval(tmI);tmI=null;SFX.end();toast('Hết giờ rồi '+P.call()+'!')}}
function runT(){if(!tmI)tmI=setInterval(tick,250);tick()}
function timerP(){const p=openPanel(`<h3>Đồng hồ đếm ngược</h3><div class="pu-big" id="puTd" style="color:#0f3d2a">${fmt(left())}</div>
 <div class="pu-row">${[5,10,15,20,35,45].map(m=>`<button class="pu-btn" data-m="${m}">${m}'</button>`).join('')}</div>
 <div class="pu-row"><input class="pu-in" id="puMin" type="number" min="1" max="180" placeholder="Số phút" style="width:120px;margin:0"><button class="pu-btn" data-x="set">Đặt</button></div>
 <div class="pu-row"><button class="pu-btn main" data-x="go">${TM.end?'Tạm dừng':'Bắt đầu'}</button><button class="pu-btn" data-x="reset">Đặt lại</button><button class="pu-btn" data-x="hide">Ẩn đồng hồ</button><button class="pu-btn" data-x="close">Đóng</button></div>`);
 p.onclick=e=>{const m=e.target.closest('[data-m]'),x=e.target.closest('[data-x]');
  const set=min=>{TM.dur=min*60;TM.left=TM.dur;TM.end=null;LS.set('pu-timer-'+LID,TM);runT();timerP()};
  if(m)return set(+m.dataset.m);if(!x)return;const k=x.dataset.x;
  if(k==='set'){const v=+p.querySelector('#puMin').value;if(v>0)set(v)}
  else if(k==='go'){if(TM.end){TM.left=left();TM.end=null}else{if(TM.left<=0)TM.left=TM.dur;TM.end=Date.now()+TM.left*1000;SFX.pick()}LS.set('pu-timer-'+LID,TM);runT();timerP()}
  else if(k==='reset'){TM.left=TM.dur;TM.end=null;LS.set('pu-timer-'+LID,TM);runT();timerP()}
  else if(k==='hide'){if(clockEl){clockEl.remove();clockEl=null}clearInterval(tmI);tmI=null;closePanel()}
  else closePanel()}}
if(TM.end)setTimeout(runT,0);

/* lớp đông: thi đua · random chia đều · cô tự chọn · cộng/trừ điểm */
let TK='pu-thidua-'+LID;
const TD=()=>{const d=LS.get(TK,null);const st=d&&(P.cls||d.day===new Date().toDateString())?d:{day:new Date().toDateString(),pts:{},done:[],off:[],cur:''};P.roster.forEach(n=>{if(st.pts[n]==null)st.pts[n]=0});return st};
const saveTD=st=>LS.set(TK,st);
P.points=()=>TD().pts;
let callEl=null;
function callBanner(n){if(!callEl){callEl=el('<div class="pu-call"></div>').firstElementChild}callEl.innerHTML=`<small>Mời bạn</small><b>${esc(n)}</b>`;callEl.classList.remove('pop');void callEl.offsetWidth;callEl.classList.add('pop');callEl.onclick=()=>{callEl.remove();callEl=null};clearTimeout(callEl._t);const ce=callEl;callEl._t=setTimeout(()=>{if(ce.isConnected)ce.remove();if(callEl===ce)callEl=null},4500)}
function classP(){const st=TD();const R=P.roster;const live=R.filter(n=>!st.off.includes(n));
 const max=Math.max(1,...live.map(n=>st.pts[n]||0));
 const p=openPanel(`<h3>Thi đua cả lớp</h3>
 <div class="pu-row" style="margin-top:0"><button class="pu-btn red" data-x="rand">🎲 Random tên</button><button class="pu-btn" data-x="new">Lượt gọi mới</button><button class="pu-btn" data-x="close">Đóng</button></div>
 <p style="margin:8px 0 4px">Đã gọi ${st.done.filter(n=>live.includes(n)).length}/${live.length} · bấm tên để gọi em đó · bấm "vắng" để bỏ qua</p>
 <div class="pu-lb">${R.map(n=>{const v=st.pts[n]||0,off=st.off.includes(n);return `<div class="pu-li${off?' off':''}${st.cur===n?' cur':''}">
   <button class="pu-nm" data-call="${esc(n)}" title="Gọi em này">${st.done.includes(n)?'✓ ':''}${esc(n)}</button>
   <span class="pu-bar"><i style="width:${Math.max(0,v)/max*100}%"></i></span>
   <button class="pu-pm" data-d="-1" data-n="${esc(n)}">−</button><b class="pu-pt">${v}</b><button class="pu-pm plus" data-d="1" data-n="${esc(n)}">+</button>
   <button class="pu-off" data-off="${esc(n)}">${off?'có mặt':'vắng'}</button></div>`}).join('')}</div>
 <div class="pu-row"><input class="pu-in" id="puAdd" placeholder="Thêm tên…" style="flex:1;margin:0;font-size:16px;min-height:44px"><button class="pu-btn" data-x="add">Thêm</button></div>
 <div class="pu-row"><button class="pu-link" data-x="zero">Đặt lại điểm về 0</button><button class="pu-link" data-x="edit">Sửa cả danh sách</button></div>`);
 p.classList.add('wide');
 const call=w=>{st.cur=w;if(!st.done.includes(w))st.done.push(w);saveTD(st);SFX.pick();callBanner(w);classP()};
 p.onclick=e=>{const t=e.target;
  const pm=t.closest('[data-d]');if(pm){const n=pm.dataset.n,d=+pm.dataset.d;st.pts[n]=(st.pts[n]||0)+d;saveTD(st);d>0?SFX.ok():SFX.no();if(d>0)toast('+1 cho '+n+'!');return classP()}
  const c=t.closest('[data-call]');if(c)return call(c.dataset.call);
  const o=t.closest('[data-off]');if(o){const n=o.dataset.off;st.off=st.off.includes(n)?st.off.filter(z=>z!==n):st.off.concat(n);saveTD(st);return classP()}
  const x=t.closest('[data-x]');if(!x)return;const k=x.dataset.x;
  if(k==='rand'){let pool=live.filter(z=>!st.done.includes(z));if(!pool.length){st.done=[];pool=live.slice()}if(!pool.length)return;
    let i=0;const spin=setInterval(()=>{callBanner(pool[Math.floor(Math.random()*pool.length)]);SFX.tap();if(++i>12){clearInterval(spin);call(pool[Math.floor(Math.random()*pool.length)])}},85)}
  else if(k==='new'){st.done=[];st.cur='';saveTD(st);classP()}
  else if(k==='zero'){Object.keys(st.pts).forEach(n=>st.pts[n]=0);saveTD(st);classP()}
  else if(k==='add'){const v=p.querySelector('#puAdd').value.trim().replace(/\s+/g,' ');if(v&&!R.includes(v)){R.push(v);P.saveRoster(R);st.pts[v]=0;saveTD(st);classP()}}
  else if(k==='edit'){const q=openPanel(`<h3>Sửa danh sách lớp</h3><p>Mỗi dòng một tên.</p><textarea class="pu-ta" id="puEd">${esc(R.join('\n'))}</textarea><div class="pu-row"><button class="pu-btn lime" data-y="ok">Lưu</button><button class="pu-btn" data-y="no">Huỷ</button></div>`);
    q.onclick=ev=>{const y=ev.target.closest('[data-y]');if(!y)return;if(y.dataset.y==='ok'){const r=[...new Set(q.querySelector('#puEd').value.split('\n').map(z=>z.trim()).filter(Boolean))];if(r.length){P.saveRoster(r);SS.set('pu-session',{name:P.name,mode:P.mode,roster:r})}}classP()}}
  else closePanel()}}

/* ---------- BẢNG GHI CHÚ TRONG SUỐT (17/12) ----------
   Cô vẽ thẳng lên bài mà KHÔNG khoá màn hình:
   - Nét vẽ "dính" vào nội dung bên dưới (lưu theo phần tử của bài + toạ độ tương đối), nên cuộn trang,
     cuộn khung đọc chia đôi, đổi tab… nét đi theo đúng chỗ (tab bị ẩn thì nét cũng ẩn).
   - Đang cầm bút vẫn: lăn chuột / kéo 2 ngón (1 ngón nếu đang dùng bút cảm ứng) để cuộn;
     chạm/bấm nhanh 1 cái (không kéo) = bấm vào bài bên dưới (chọn đáp án, Check, mở tab…).
   - Nút "✏️ Đang vẽ ⇄ 👆 Đang bấm bài": tắt bút hẳn để thao tác như bình thường, nét vẫn hiện.
   - "✕ Cất bút": cất thanh công cụ, nét vẫn nằm trên bài. "🗑 Xoá hết" (Hoàn tác được).
   - Thoát bài bằng nút Trang chủ / link trong bài → hỏi có xoá ghi chú không.
     Đóng tab thì trình duyệt không cho hỏi → lần sau mở bài sẽ hỏi giữ hay xoá ghi chú cũ.
   - 5 bài có bảng vẽ riêng che kín màn hình (#nb có canvas, nút #bNote) → dùng bảng này thay. */
const INK_K='pu-ink-'+LID,NOTE_K='pu-board-'+LID;
const INK={strokes:[],hist:[],open:false,draw:true,tool:'pen',col:'#e63946',size:6,white:false,hide:false,cv:null,cx:null,w:null,ta:null,raf:0,cache:new Map(),fs:LS.get('pu-tx-fs',28),bold:LS.get('pu-tx-b',true)};
const TXZ=[14,16,18,20,24,28,32,36,40,48,56,64,80,96];
const r1=v=>Math.round(v*10)/10;
const noteText=()=>INK.ta?INK.ta.value:(LS.get(NOTE_K,{}).notes||'');
const inkHas=()=>INK.strokes.length>0||!!String(noteText()).trim();
function inkLoad(){const s=LS.get(INK_K,null);INK.strokes=(s&&Array.isArray(s.s))?s.s.filter(x=>x&&x.p&&x.p.length):[]}
function inkSave(){LS.set(INK_K,{s:INK.strokes});LS.set(NOTE_K,{notes:noteText()})}
function inkWipe(){INK.hist.push(INK.strokes.slice());INK.strokes=[];if(INK.ta)INK.ta.value='';try{localStorage.removeItem(INK_K);localStorage.removeItem(NOTE_K)}catch(e){}req()}
function req(){if(!INK.raf&&INK.cv)INK.raf=requestAnimationFrame(inkDraw)}
/* phần tử bên dưới điểm (bỏ qua lớp vẽ) */
function under(x,y){const cv=INK.cv;if(!cv)return document.elementFromPoint(x,y);const o=cv.style.pointerEvents;cv.style.pointerEvents='none';const t=document.elementFromPoint(x,y);cv.style.pointerEvents=o;return t}
const SVGNS='http://www.w3.org/2000/svg';
const canScroll=e=>{const cs=getComputedStyle(e);return /(auto|scroll|overlay)/.test(cs.overflowY+' '+cs.overflowX)&&(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)};
/* chọn phần tử để "neo" nét: khối đủ lớn gần nhất (thẻ câu hỏi, đoạn văn, khung bài…) */
function pickA(x,y){let e=under(x,y);
  while(e&&e!==document.body&&e!==document.documentElement){
    const svgIn=e.namespaceURI===SVGNS&&e.tagName.toLowerCase()!=='svg';
    if(!svgIn&&!/^(BUTTON|A|LABEL|INPUT|TEXTAREA|SELECT|OPTION|SPAN|B|I|EM|STRONG|U|SMALL|IMG|BR|SUP|SUB|MARK|CODE)$/.test(e.tagName)){const r=e.getBoundingClientRect();if(r.height>=60&&r.width>=160)return e}
    e=e.parentElement}
  return document.documentElement}
function aPath(e){if(!e||e===document.body||e===document.documentElement)return 'D';const p=[];
  while(e&&e!==document.body){if(e.id&&!/[\s>]/.test(e.id)&&document.getElementById(e.id)===e){p.unshift('#'+e.id);break}
    const par=e.parentElement;if(!par)return 'D';p.unshift([].indexOf.call(par.children,e));e=par}
  return p.join('>')}
function aGet(k){if(k==='D')return document.documentElement;let e=INK.cache.get(k);if(e&&e.isConnected)return e;
  e=document.body;for(const part of k.split('>')){if(!e)break;e=part[0]==='#'?document.getElementById(part.slice(1)):e.children[+part]}
  if(e)INK.cache.set(k,e);return e||null}
/* vị trí gốc (góc trên trái) của phần tử neo trên màn hình + khung cắt nếu nằm trong khung cuộn riêng */
function aBase(k){if(k==='W')return INK.white?{x:0,y:0,clip:null}:null;if(INK.white)return null;
  const e=aGet(k);if(!e)return null;
  if(k==='D'){const r=e.getBoundingClientRect();return{x:r.left,y:r.top,clip:null}}
  if(!e.getClientRects().length)return null;
  const r=e.getBoundingClientRect();let x=r.left,y=r.top,clip=null;
  if(canScroll(e)){x+=e.clientLeft-e.scrollLeft;y+=e.clientTop-e.scrollTop;clip=[r.left,r.top,r.right,r.bottom]}
  else{let p=e.parentElement;while(p&&p!==document.body&&p!==document.documentElement){if(canScroll(p)){const q=p.getBoundingClientRect();clip=[q.left,q.top,q.right,q.bottom];break}p=p.parentElement}}
  return{x,y,clip}}
const TXF=(fs,wt)=>`${wt||700} ${fs}px "Be Vietnam Pro",system-ui,sans-serif`,TXS={3:20,6:28,12:40};
function txBox(cx,s){cx.save();cx.font=TXF(s.fs,s.wt);const L=String(s.txt||'').split('\n');let w=0;for(const l of L)w=Math.max(w,cx.measureText(l).width);cx.restore();return[w,L.length*s.fs*1.3,L]}
function sDraw(cx,s,b){const p=s.p,n=p.length;if(!n||s._ed)return;cx.save();
  if(s.t==='tx'){if(b.clip){cx.beginPath();cx.rect(b.clip[0],b.clip[1],b.clip[2]-b.clip[0],b.clip[3]-b.clip[1]);cx.clip()}
    const[,,L]=txBox(cx,s),x=p[0]+b.x,y=p[1]+b.y;cx.font=TXF(s.fs,s.wt);cx.textBaseline='top';cx.lineJoin='round';
    L.forEach((l,i)=>{const yy=y+i*s.fs*1.3+s.fs*.1;cx.lineWidth=Math.max(3,s.fs/7);cx.strokeStyle='rgba(255,255,255,.9)';cx.strokeText(l,x,yy);cx.fillStyle=s.c;cx.fillText(l,x,yy)});cx.restore();return}
  if(b.clip){cx.beginPath();cx.rect(b.clip[0],b.clip[1],b.clip[2]-b.clip[0],b.clip[3]-b.clip[1]);cx.clip()}
  cx.globalAlpha=s.t==='hl'?.35:1;cx.strokeStyle=cx.fillStyle=s.c;cx.lineWidth=s.w;cx.lineCap='round';cx.lineJoin='round';
  if(n<=2){cx.beginPath();cx.arc(p[0]+b.x,p[1]+b.y,s.w/2,0,7);cx.fill()}
  else{cx.beginPath();cx.moveTo(p[0]+b.x,p[1]+b.y);for(let i=2;i<n;i+=2)cx.lineTo(p[i]+b.x,p[i+1]+b.y);cx.stroke()}
  cx.restore()}
function inkDraw(){INK.raf=0;const cv=INK.cv,cx=INK.cx;if(!cv)return;
  const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);if(INK.hide){txPlace();return}
  const L=new Map();for(const s of INK.strokes){let b=L.get(s.a);if(b===undefined){b=aBase(s.a);L.set(s.a,b)}if(b)sDraw(cx,s,b)}txPlace()}
const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-ax-t*dx,py-ay-t*dy)};
function erase(x,y){const R=INK.size*2+8,L=new Map();let did=false;
  INK.strokes=INK.strokes.filter(s=>{let b=L.get(s.a);if(b===undefined){b=aBase(s.a);L.set(s.a,b)}if(!b)return true;const p=s.p,rr=R+s.w/2;
    if(s.t==='tx'){const[w,h]=txBox(INK.cx,s),X=p[0]+b.x,Y=p[1]+b.y;if(x>=X-R&&x<=X+w+R&&y>=Y-R&&y<=Y+h+R){did=true;return false}return true}
    for(let i=0;i<p.length;i+=2){const ax=p[i]+b.x,ay=p[i+1]+b.y,j=i+2<p.length?i+2:i;if(segD(x,y,ax,ay,p[j]+b.x,p[j+1]+b.y)<=rr){did=true;return false}}return true});
  if(did)req();return did}
/* khung cuộn phù hợp dưới điểm (có hướng cuộn thì chọn khung còn cuộn được theo hướng đó) */
function scroller(t,dy){let e=t;while(e&&e!==document.body&&e!==document.documentElement){if(canScroll(e)){if(dy==null||dy===0||(dy>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0))return e}e=e.parentElement}return null}
const scrollBy2=(s,dx,dy)=>{if(s)s.scrollBy(dx,dy);else window.scrollBy(dx,dy)};
/* chạm nhanh khi đang vẽ = bấm vào bài bên dưới */
function passClick(x,y,e){const t=under(x,y);if(!t||t===document.documentElement)return;
  const o={bubbles:true,cancelable:true,composed:true,view:window,clientX:x,clientY:y,screenX:e.screenX,screenY:e.screenY,button:0,detail:1};
  const P2=Object.assign({pointerId:9999,pointerType:'mouse',isPrimary:true},o);
  try{t.dispatchEvent(new PointerEvent('pointerdown',Object.assign({},P2,{buttons:1})))}catch(x){}
  t.dispatchEvent(new MouseEvent('mousedown',Object.assign({},o,{buttons:1})));
  const f=t.closest&&t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"]');
  if(f){try{f.focus()}catch(x){}if(f.tagName==='SELECT'&&f.showPicker)try{f.showPicker()}catch(x){}}
  try{t.dispatchEvent(new PointerEvent('pointerup',P2))}catch(x){}
  t.dispatchEvent(new MouseEvent('mouseup',o));t.dispatchEvent(new MouseEvent('click',o))}
/* ⌨️ gõ chữ thẳng lên bài: bấm chỗ nào gõ chỗ đó (chữ cũng dính theo bài như nét bút) */
function txHit(x,y){const L=new Map();for(let i=INK.strokes.length-1;i>=0;i--){const s=INK.strokes[i];if(s.t!=='tx')continue;let b=L.get(s.a);if(b===undefined){b=aBase(s.a);L.set(s.a,b)}if(!b)continue;
  const[w,h]=txBox(INK.cx,s),X=s.p[0]+b.x,Y=s.p[1]+b.y;if(x>=X-6&&x<=X+w+6&&y>=Y-6&&y<=Y+h+6)return s}return null}
function txEnd(){const E=INK.ed;if(!E)return;INK.ed=null;const{s,ta,old}=E;const v=ta.value.replace(/\s+$/,'');ta.remove();if(E.mv)E.mv.remove();delete s._ed;
  INK.hist.push(old);if(INK.hist.length>60)INK.hist.shift();
  const i=INK.strokes.indexOf(s);if(!v){if(i>=0)INK.strokes.splice(i,1)}else{const n=Object.assign({},s,{txt:v});if(i>=0)INK.strokes[i]=n;else INK.strokes.push(n)}
  if(!v&&!old.includes(s))INK.hist.pop();inkSave();req()}
function txPlace(){const E=INK.ed;if(!E)return;const b=aBase(E.s.a);if(!b){E.ta.style.display=E.mv.style.display='none';return}E.ta.style.display=E.mv.style.display='';const X=E.s.p[0]+b.x-8,Y=E.s.p[1]+b.y-4;E.ta.style.left=X+'px';E.ta.style.top=Y+'px';E.mv.style.left=(X-36)+'px';E.mv.style.top=(Y+2)+'px'}
function txFit(){const E=INK.ed;if(!E)return;const ta=E.ta;ta.style.height='auto';ta.style.width='auto';ta.style.width=Math.max(160,ta.scrollWidth+24)+'px';ta.style.height=ta.scrollHeight+'px'}
function txStyle(){const E=INK.ed;if(!E)return;E.s.c=INK.col;E.s.fs=INK.fs;E.s.wt=INK.bold?700:400;E.ta.style.color=E.s.c;E.ta.style.fontSize=E.s.fs+'px';E.ta.style.fontWeight=E.s.wt;txFit()}
function txBar(){const w=INK.w;if(!w)return;const bar=w.querySelector('.pu-bbar');bar.classList.toggle('txm',INK.tool==='tx');w.querySelector('.fsv').textContent=INK.fs;w.querySelector('[data-f="b"]').classList.toggle('on',!!INK.bold)}
function txMove(s,x0,y0,x,y,p0){s.p[0]=r1(p0[0]+x-x0);s.p[1]=r1(p0[1]+y-y0)}
function txOpen(x,y){txEnd();let s=txHit(x,y);const old=INK.strokes.slice();
  if(!s){let k='W',b={x:0,y:0};if(!INK.white){const a=pickA(x,y);k=aPath(a);if(k!=='D')INK.cache.set(k,a);b=aBase(k)||b}
    s={a:k,t:'tx',c:INK.col,fs:INK.fs,wt:INK.bold?700:400,p:[r1(x-b.x),r1(y-b.y-INK.fs*.65)],txt:''}}
  else{INK.fs=s.fs||28;INK.bold=(s.wt||700)>=600;INK.col=s.c;if(INK.w)INK.w.querySelectorAll('[data-c]').forEach(z=>z.classList.toggle('on',z.dataset.c===s.c));txBar()}
  s._ed=1;const ta=document.createElement('textarea');ta.className='pu pu-txed';ta.value=s.txt||'';ta.rows=1;ta.spellcheck=false;ta.placeholder='Gõ ghi chú…';
  ta.style.color=s.c;ta.style.fontSize=s.fs+'px';ta.style.fontWeight=s.wt||700;document.body.appendChild(ta);
  const mv=document.createElement('div');mv.className='pu pu-txmv';mv.textContent='✥';mv.title='Giữ và kéo để di chuyển khung chữ';document.body.appendChild(mv);INK.ed={s,ta,old,mv};
  let M=null;mv.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{mv.setPointerCapture(e.pointerId)}catch(x){}M={id:e.pointerId,x0:e.clientX,y0:e.clientY,p0:s.p.slice()}});
  mv.addEventListener('pointermove',e=>{if(!M||M.id!==e.pointerId)return;txMove(s,M.x0,M.y0,e.clientX,e.clientY,M.p0);txPlace()});
  const mvEnd=e=>{if(!M||M.id!==e.pointerId)return;M=null;setTimeout(()=>{try{ta.focus({preventScroll:true})}catch(x){}},0)};mv.addEventListener('pointerup',mvEnd);mv.addEventListener('pointercancel',mvEnd);
  mv.addEventListener('mousedown',e=>e.preventDefault());txPlace();txFit();req();try{ta.focus({preventScroll:true})}catch(x){}
  ta.addEventListener('input',txFit);
  ta.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'||(e.key==='Enter'&&(e.ctrlKey||e.metaKey))){e.preventDefault();txEnd()}});
  ta.addEventListener('keyup',e=>e.stopPropagation());ta.addEventListener('keypress',e=>e.stopPropagation());
  ta.addEventListener('blur',()=>setTimeout(()=>{if(INK.ed&&INK.ed.ta===ta&&document.activeElement!==ta)txEnd()},120));
  setTimeout(()=>{ta.focus();const n=ta.value.length;ta.setSelectionRange(n,n)},0)}
function inkLayer(){if(INK.cv)return;
  const cv=document.createElement('canvas');cv.className='pu pu-ink';document.body.appendChild(cv);INK.cv=cv;INK.cx=cv.getContext('2d');
  let G=null,penSeen=false;const tp=new Map();
  const cen=()=>{const a=[...tp.values()];return[a.reduce((s,p)=>s+p[0],0)/a.length,a.reduce((s,p)=>s+p[1],0)/a.length]};
  const panStart=()=>{const c=cen();G={kind:'pan',c,t:under(c[0],c[1])}};
  const dropLive=()=>{if(G&&G.kind!=='pan'&&INK.hist.length){INK.strokes=INK.hist.pop();req()}G=null};
  cv.addEventListener('pointerdown',e=>{
    if(e.pointerType==='pen')penSeen=true;
    if(e.pointerType==='touch'){tp.set(e.pointerId,[e.clientX,e.clientY]);
      if(!INK.white&&(penSeen||tp.size>=2)){if(G&&G.kind!=='pan'&&G.type==='touch')dropLive();if(!G||G.kind==='pan')panStart();return}
      if((e.width||0)>40||(e.height||0)>40)return}
    if(G){if(G.kind!=='pan'&&e.pointerType==='pen'&&G.type==='touch')dropLive();else return}
    e.preventDefault();
    if(INK.tool==='tx'){const x=e.clientX,y=e.clientY;if(INK.ed){txEnd();return}const h=txHit(x,y);
      if(!h){txOpen(x,y);return}try{cv.setPointerCapture(e.pointerId)}catch(x){}
      INK.hist.push(INK.strokes.slice());if(INK.hist.length>60)INK.hist.shift();const i=INK.strokes.indexOf(h),n=Object.assign({},h,{p:h.p.slice()});INK.strokes[i]=n;
      G={kind:'mv',id:e.pointerId,type:e.pointerType,x0:x,y0:y,t0:Date.now(),moved:0,s:n,p0:h.p.slice()};return}
    try{cv.setPointerCapture(e.pointerId)}catch(x){}
    const x=e.clientX,y=e.clientY;G={kind:INK.tool==='er'?'er':'draw',id:e.pointerId,type:e.pointerType,x0:x,y0:y,t0:Date.now(),moved:0,did:false};
    INK.hist.push(INK.strokes.slice());if(INK.hist.length>60)INK.hist.shift();
    if(G.kind==='draw'){let k='W',b={x:0,y:0};if(!INK.white){const a=pickA(x,y);k=aPath(a);if(k!=='D')INK.cache.set(k,a);b=aBase(k)||b}
      G.b=b;G.s={a:k,t:INK.tool,c:INK.col,w:INK.tool==='hl'?INK.size*3:INK.size,p:[r1(x-b.x),r1(y-b.y)]};INK.strokes.push(G.s);req()}
    else G.did=erase(x,y)});
  cv.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'&&tp.has(e.pointerId)){tp.set(e.pointerId,[e.clientX,e.clientY]);
      if(G&&G.kind==='pan'){const c=cen(),dx=c[0]-G.c[0],dy=c[1]-G.c[1];G.c=c;scrollBy2(scroller(G.t,-dy),-dx,-dy);return}}
    if(!G){if(INK.tool==='tx'&&e.pointerType!=='touch')cv.style.cursor=txHit(e.clientX,e.clientY)?'move':'';return}
    if(G.id!==e.pointerId)return;const x=e.clientX,y=e.clientY;G.moved=Math.max(G.moved,Math.hypot(x-G.x0,y-G.y0));
    if(G.kind==='mv'){if(G.moved>=6){txMove(G.s,G.x0,G.y0,x,y,G.p0);req()}return}
    let list=e.getCoalescedEvents?e.getCoalescedEvents():null;if(!list||!list.length)list=[e];
    if(G.kind==='draw'){const p=G.s.p;for(const c of list){const px=r1(c.clientX-G.b.x),py=r1(c.clientY-G.b.y);if(Math.abs(px-p[p.length-2])+Math.abs(py-p[p.length-1])>=1.5)p.push(px,py)}req()}
    else for(const c of list)if(erase(c.clientX,c.clientY))G.did=true});
  const end=e=>{
    if(e.pointerType==='touch'&&tp.has(e.pointerId)){tp.delete(e.pointerId);if(G&&G.kind==='pan'){if(!tp.size)G=null;else panStart();return}}
    if(!G||G.id!==e.pointerId)return;const g=G;G=null;
    if(g.kind==='mv'){if(g.moved<6){INK.strokes=INK.hist.pop();req();txOpen(g.x0,g.y0)}else{inkSave();req()}return}
    const tap=e.type==='pointerup'&&g.moved<6&&Date.now()-g.t0<350&&!INK.white;
    if(tap&&!(g.kind==='er'&&g.did)){if(INK.hist.length)INK.strokes=INK.hist.pop();req();passClick(g.x0,g.y0,e);return}
    if(g.kind==='er'&&!g.did){INK.hist.pop();return}
    inkSave();req()};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const k=e.deltaMode===1?40:e.deltaMode===2?innerHeight:1,dx=e.deltaX*k,dy=e.deltaY*k;
    scrollBy2(scroller(under(e.clientX,e.clientY),dy),dx,dy)},{passive:false});
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('scroll',req,{capture:true,passive:true});addEventListener('resize',req);
  if(window.visualViewport){visualViewport.addEventListener('resize',req);visualViewport.addEventListener('scroll',req)}
  document.addEventListener('transitionend',req,true);document.addEventListener('animationend',req,true);document.addEventListener('toggle',req,true);
  new MutationObserver(req).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden','open']});
  setInterval(()=>{if(INK.strokes.length)req()},500);
}
function inkMode(){const cv=INK.cv;if(!cv)return;const dr=INK.white||(INK.open&&INK.draw);cv.classList.toggle('draw',dr);cv.classList.toggle('white',INK.white);cv.classList.toggle('tx',INK.tool==='tx');if(INK.tool!=='tx')cv.style.cursor='';if(!dr||INK.tool!=='tx')txEnd();txBar();
  const w=INK.w;if(!w)return;const m=w.querySelector('[data-x="mode"]');m.classList.toggle('int',!dr);m.textContent=dr?'✏️ Đang vẽ':'👆 Bấm bài';m.title=dr?'Bấm để tắt bút, thao tác bài như bình thường (nét vẫn giữ)':'Bấm để vẽ tiếp';
  w.querySelector('[data-x="white"]').textContent=INK.white?'⬜ Bỏ trắng':'⬜ Trắng';const hd=w.querySelector('[data-x="hide"]');hd.textContent=INK.hide?'🙈 Hiện nét':'👁 Ẩn';hd.title=INK.hide?'Hiện lại nét vẽ':'Ẩn tạm nét vẽ';req()}
function inkClose(){txEnd();INK.open=false;INK.white=false;if(INK.ta){LS.set(NOTE_K,{notes:INK.ta.value});INK.ta.remove();INK.ta=null}if(INK.w){INK.w.parentNode.remove();INK.w=null}inkMode()}
/* bảng ghi chú giảng bài */
function board(){closePanel();inkLayer();if(INK.open){inkClose();return}
  INK.open=true;INK.draw=true;INK.hide=false;
  const B=(INK.tool),S=INK.size;
  const w=el(`<div class="pu-board${LS.get('pu-bbar-top',false)?' top':''}"><div class="pu-bbar">
  <button data-x="mode" class="mode"></button><i></i>
  ${['#e63946','#1f6fd0','#1f9a5a','#111','#ffd23f'].map(c=>`<button class="sw${c===INK.col?' on':''}" data-c="${c}" style="background:${c}" title="Màu"></button>`).join('')}<i></i>
  <button data-t="pen"${B==='pen'?' class="on"':''}>✏️ Bút</button><button data-t="hl"${B==='hl'?' class="on"':''} title="Bút dạ quang tô chữ">🖍️ Tô</button><button data-t="tx"${B==='tx'?' class="on"':''} title="Gõ chữ bằng bàn phím: bấm lên bài chỗ nào, gõ chỗ đó">⌨️ Gõ chữ</button><button data-t="er"${B==='er'?' class="on"':''}>🧽 Tẩy</button><i></i>
  <button data-s="3" class="sz${S===3?' on':''}" title="Nét nhỏ">•</button><button data-s="6" class="sz${S===6?' on':''}" title="Nét vừa">●</button><button data-s="12" class="sz${S===12?' on':''}" title="Nét to">⬤</button>
  <button data-f="-" class="txo" title="Chữ nhỏ lại">A−</button><span class="txo fsv" title="Cỡ chữ">28</span><button data-f="+" class="txo" title="Chữ to lên">A+</button><button data-f="b" class="txo" title="Chữ đậm / chữ thường" style="font-size:18px;font-family:Georgia,serif">B</button><i></i>
  <button data-x="undo" title="Hoàn tác">↶</button><button data-x="clear" title="Xoá hết nét vẽ (Hoàn tác được)">🗑 Xoá hết</button><button data-x="hide"></button><button data-x="white" title="Bảng trắng che bài để giảng riêng"></button><button data-x="notes" title="Khung ghi chú riêng bên phải màn hình">🗒</button>
  <button data-x="flip" title="Chuyển thanh công cụ lên trên / xuống dưới">⇅</button><button data-x="close" class="cl" title="Cất thanh công cụ, nét vẫn giữ trên bài">✕ Cất bút</button></div></div>`).firstElementChild;
  INK.w=w;const saved=LS.get(NOTE_K,{});
  const ta=document.createElement('textarea');ta.className='pu pu-notes';ta.placeholder='Gõ ghi chú giảng bài ở đây…';ta.value=saved.notes||'';ta.style.display=ta.value?'block':'none';w.parentNode.appendChild(ta);INK.ta=ta;ta.oninput=inkSave;
  w.addEventListener('mousedown',e=>{if(INK.ed&&e.target.closest('[data-c],[data-s],[data-f]'))e.preventDefault()});
  const on=(sel,b)=>w.querySelectorAll(sel).forEach(z=>z.classList.toggle('on',z===b));
  w.querySelector('.pu-bbar').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.c){INK.col=b.dataset.c;on('[data-c]',b);if(INK.tool==='er'){INK.tool='pen';on('[data-t]',w.querySelector('[data-t="pen"]'))}INK.draw=true;INK.hide=false}
    else if(b.dataset.t){INK.tool=b.dataset.t;on('[data-t]',b);INK.draw=true;INK.hide=false;if(INK.tool==='tx'&&!LS.get('pu-tx-tip',false)){LS.set('pu-tx-tip',true);toast('Bấm lên bài chỗ muốn ghi rồi gõ · Enter xuống dòng · Esc hoặc bấm ra ngoài là xong · bấm chữ cũ để sửa · giữ chữ kéo đi (hoặc nút ✥) để di chuyển · A− A+ cỡ chữ · B chữ đậm')}}
    else if(b.dataset.s){INK.size=+b.dataset.s;on('[data-s]',b);INK.draw=true}
    else if(b.dataset.f){const f=b.dataset.f;if(f==='b')INK.bold=!INK.bold;else{let i=TXZ.findIndex(z=>z>=INK.fs);if(i<0)i=TXZ.length-1;i=Math.max(0,Math.min(TXZ.length-1,i+(f==='+'?1:-1)));INK.fs=TXZ[i]}LS.set('pu-tx-fs',INK.fs);LS.set('pu-tx-b',INK.bold);txBar()}
    if((b.dataset.c||b.dataset.f)&&INK.ed){txStyle();setTimeout(()=>INK.ed&&INK.ed.ta.focus(),0)}
    else{const k=b.dataset.x;
      if(k==='mode'){if(INK.white)INK.white=false;else INK.draw=!INK.draw}
      else if(k==='undo'){txEnd();if(INK.hist.length){INK.strokes=INK.hist.pop();inkSave()}}
      else if(k==='clear'){txEnd();if(INK.strokes.length){INK.hist.push(INK.strokes.slice());INK.strokes=[];inkSave();toast('Đã xoá hết nét vẽ · lỡ tay thì bấm ↶ Hoàn tác')}}
      else if(k==='hide')INK.hide=!INK.hide;
      else if(k==='white'){INK.white=!INK.white;INK.hide=false}
      else if(k==='notes'){ta.style.display=ta.style.display==='none'?'block':'none';if(ta.style.display==='block')ta.focus()}
      else if(k==='flip'){const t=!w.classList.contains('top');w.classList.toggle('top',t);LS.set('pu-bbar-top',t)}
      else if(k==='close'){inkSave();inkClose();return}}
    inkMode()};
  inkMode();
  if(!LS.get('pu-ink-tip',false)){LS.set('pu-ink-tip',true);toast('Vẽ thẳng lên bài · lăn chuột / kéo 2 ngón để cuộn · bấm nhanh 1 cái = chọn đáp án')}
}
/* thoát bài → hỏi xoá ghi chú */
function leaveAsk(go){if(!inkHas()){go();return}
  const n=INK.strokes.length,t=!!String(noteText()).trim();
  const o=el(`<div class="pu-ov"><div class="pu-card"><p class="pu-x">Trước khi thoát bài</p><h2>Xoá ghi chú trên bài này không?</h2>
   <p>Bài đang có ${n?n+' nét vẽ':''}${n&&t?' và ':''}${t?'ghi chú chữ':''}. Giữ lại thì lần sau mở bài vẫn còn.</p>
   <div class="pu-row"><button class="pu-btn red" data-y="del">🗑 Xoá ghi chú & thoát</button><button class="pu-btn main" data-y="keep">Giữ ghi chú & thoát</button><button class="pu-btn" data-y="stay">Ở lại bài</button></div></div></div>`);
  o.onclick=e=>{const y=e.target.closest('[data-y]');if(!y)return;const k=y.dataset.y;o.remove();if(k==='stay')return;if(k==='del')inkWipe();else inkSave();go()}}
P.leave=leaveAsk;
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
  let u;try{u=new URL(a.href,location.href)}catch(x){return}if(u.origin!==location.origin||u.pathname===location.pathname||!TOOLS.includes('board')||!inkHas())return;
  e.preventDefault();e.stopPropagation();leaveAsk(()=>{location.href=u.href})},true);
/* bài có bảng vẽ riêng che kín màn hình → mở bảng trong suốt này thay */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#bNote');if(!b||!document.querySelector('#nb canvas')||!TOOLS.includes('board'))return;e.preventDefault();e.stopPropagation();board()},true);
/* mở lại bài còn ghi chú cũ → hỏi giữ hay xoá */
function inkBoot(){if(!TOOLS.includes('board'))return;inkLoad();const t=!!String(noteText()).trim();if(!INK.strokes.length&&!t)return;inkLayer();req();
  const n=INK.strokes.length,p=openPanel(`<h3>📝 Ghi chú lần trước</h3><p>Bài này còn ${n?n+' nét vẽ':''}${n&&t?' và ':''}${t?'ghi chú chữ':''} từ lần trước.</p><div class="pu-row"><button class="pu-btn main" data-k="keep">Giữ lại</button><button class="pu-btn red" data-k="del">🗑 Xoá hết</button></div>`);
  p.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;if(b.dataset.k==='del'){inkWipe();INK.hist=[];toast('Đã xoá ghi chú cũ')}closePanel()}}

/* nộp bài */
async function submit(){let sc=null;try{sc=window.PU_GETSCORE?window.PU_GETSCORE():null}catch(e){}
 const mins=Math.round((Date.now()-P.start)/60000);
 const has=sc&&sc.tong!==''&&sc.tong!=null;const txt=has?`${sc.dung}/${sc.tong} câu đúng`+(sc.chua?` · còn ${sc.chua} câu chưa làm`:''):(P.mode==='group'?'Điểm thi đua của từng bạn sẽ được gửi cho cô.':'Bài này chưa tự chấm điểm, cô sẽ ghi nhận em đã làm xong.');
 const p=openPanel(`<h3>${P.mode==='group'?'Gửi điểm thi đua cho cô?':'Nộp bài nha '+esc(P.call())+'?'}</h3><p>${esc(txt)}</p><p>Thời gian: khoảng ${mins} phút.</p><div class="pu-row"><button class="pu-btn main" data-x="ok">Nộp cho cô</button><button class="pu-btn" data-x="close">Làm tiếp</button></div>`);
 p.onclick=async e=>{const x=e.target.closest('[data-x]');if(!x)return;if(x.dataset.x!=='ok')return closePanel();
  const base={diem:has?sc.dung:'',tong:has?sc.tong:'',phut:mins};
  const lop=(sc&&sc.lop)||(P.mode==='group'?P.points():null);
  if(lop&&P.mode==='group'){for(const [n,pt] of Object.entries(lop)){await post(Object.assign(row('Điểm thi đua',{diem:pt,tong:'',phut:mins}),{ten:n}))}}
  const ok=await post(row('Nộp bài',base));closePanel();SFX.win();
  toast(ok?'Cô đã nhận bài của '+P.call()+' rồi nha!':'Đã lưu, máy sẽ gửi cho cô khi có mạng/khi cô nối Sheet.')}}

/* kết thúc bài: xoá tiến độ đã nhớ của lớp này rồi về trang chủ */
function endP(){const who=P.mode==='group'?'lớp '+P.cls:P.name;
  const p=openPanel(`<h3>🏁 Kết thúc bài cho ${esc(who)}?</h3><p>Máy đang nhớ chỗ học dở, đáp án đã chọn và điểm thi đua của ${esc(who)} ở bài này. Kết thúc bài sẽ <b>xoá hết</b> để lần sau học lại từ đầu.</p><p>Muốn lưu điểm về Sheet thì bấm "Nộp bài" trước nha.</p><div class="pu-row"><button class="pu-btn red" data-x="ok">🏁 Kết thúc & xoá tiến độ</button><button class="pu-btn" data-x="close">Học tiếp</button></div>`);
  p.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;closePanel();if(x.dataset.x!=='ok')return;endLesson();SFX.end();toast('Đã kết thúc bài cho '+who+'!');setTimeout(()=>{location.href=ROOT+'index.html'},900)}}

/* ---------- khởi động ---------- */

/* ---------- tone màu chung của web: theo khu vườn đang chọn ----------
   Mọi màu cũ (Noel, Tết mai vàng, màu lạ cùng họ) đổi thành biến --pv* do vuon.js đặt trên <html>, nên đổi vườn là đổi màu ngay.
   Tự chạy với mọi bài, kể cả bài mới. Bài không muốn đổi: <html data-notone>. */
/* data-notone="khung": bài có màu mang nghĩa (thang pH, phân loại…) hoặc phiếu in: chỉ đổi đúng các màu bảng Noel/Tết cũ, vẫn có vườn và buổi tối.
   data-notone (để trống): trang có hình riêng (game, Ngữ pháp nền tảng), không đổi gì. */
function toneOn(){const v=document.documentElement.getAttribute('data-notone');return v===null||v==='khung'}
const KHUNG=document.documentElement.getAttribute('data-notone')==='khung';
const MAU=(()=>{
  const hex=n=>'#'+n.map(x=>x.toString(16).padStart(2,'0')).join('');
  /* bảng Noel cũ + bảng Tết -> tên biến */
  const CU={"#3a1806":"ink","#562400":"cac","#8f0500":"red","#650300":"redd","#f7e3de":"hong","#ecc4bd":"hong2","#fffbe9":"nen","#ffecc5":"soft","#fff4dc":"nen2","#f0d6ad":"soft2","#c8913a":"phu","#9c5a1f":"mut","#044529":"grn","#02301c":"grnd","#e4efe7":"la","#c8ddcf":"la2",
   "#4a1407":"ink","#5a1a0a":"cac","#c8161d":"red","#8f0c12":"redd","#ffe6da":"hong","#ffc9b5":"hong2","#fff3c4":"nen","#ffdf7a":"soft","#fff8de":"nen2","#f6cd62":"soft2","#e39a00":"phu","#86543a":"mut","#2f7a34":"grn","#1f5a26":"grnd","#e6f4d4":"la","#c5e3a0":"la2","#ffc21a":"vang"};
  const hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
    if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]};
  const ten=(r,g,b)=>{const h0=hex([r,g,b]);if(CU[h0])return CU[h0];if(KHUNG)return null;const[h,s,l]=hsl(r,g,b);
    if(s<.15)return l<.25?'ink':null;
    if(h<14||h>=330){if(l>=.9)return'hong';if(l>=.78)return'hong2';return l<.33?'redd':'red'}
    if(h<60){if(l>=.95)return'nen';if(l>=.86)return'soft';if(l>=.74)return'soft2';if(h>=38&&l>.45)return'phu';return l<.42?'cac':'mut'}
    if(h<100){if(l>=.55)return l>=.9?'nen2':'soft';return'grn'}
    if(h<200){if(l>=.9)return'la';if(l>=.78)return'la2';return l<.28?'grnd':'grn'}
    return null};
  const HEX=/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g,RGB=/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([\d.]+)\s*)?\)/g;
  const mau=v=>v.replace(HEX,m=>{let t=m.slice(1);if(t.length<5)t=[...t].map(c=>c+c).join('');const n=ten(...[0,2,4].map(i=>parseInt(t.slice(i,i+2),16)));if(!n)return m;const a=t.slice(6);return a&&a!=='ff'?`rgba(var(--pv-${n}3),${(parseInt(a,16)/255).toFixed(2)})`:`var(--pv-${n})`})
    .replace(RGB,(m,a,b,c,al)=>{const n=ten(+a,+b,+c);return !n?m:al!==undefined&&+al<1?`rgba(var(--pv-${n}3),${al})`:`var(--pv-${n})`});
  /* viền đậm và bóng cứng kiểu cũ -> viền nhạt, bóng mềm. dam = biến riêng của bài đang mang màu chữ đậm */
  const dam=new Set(['--pv-ink','--pv-cac']),D='var\\((--[\\w-]+)(?:,[^()]*)?\\)';
  const VIEN=new RegExp('(^|[;{\\s])(border(?:-(?:top|left|right|bottom))?:\\s*[^;{}]*?(?:solid|double)\\s+)'+D,'g'),BONG=new RegExp('(-?[\\d.]+)px\\s+(-?[\\d.]+)px\\s+0(?:px)?(?:\\s+0(?:px)?)?\\s+'+D,'g'),
   BONG2=new RegExp(D+'\\s+(-?[\\d.]+)px\\s+(-?[\\d.]+)px\\s+0px(?:\\s+0px)?','g');
  const bong=(m,x,y)=>{const k=Math.min(8,Math.max(Math.abs(x),Math.abs(y)));return k?`0 ${Math.ceil(k*.7)}px ${Math.round(k*3)}px rgba(var(--pv-ink3),.15)`:m};
  const mem=v=>KHUNG?v:v.replace(VIEN,(m,a,b,c)=>dam.has(c)?a+b+'rgba(var(--pv-ink3),.2)':m).replace(BONG,(m,x,y,c)=>dam.has(c)?bong(m,x,y):m).replace(BONG2,(m,c,x,y)=>dam.has(c)?bong(m,x,y):m);
  /* chữ: tiêu đề Fraunces, chữ thường Nunito (phiên âm vẫn dùng font cũ vì cần đủ ký hiệu IPA) */
  const FT=/(["']?)(Paytone One|Playfair Display|Great Vibes|Baloo 2|Dancing Script|Lobster|Pacifico)\1/g,FC=/(["']?)(Be Vietnam Pro|Lexend|Quicksand)\1/g;
  const phong=v=>KHUNG||/Fraunces|Nunito/.test(v)?v:v.replace(FT,'Fraunces,$&').replace(FC,'Nunito,$&');

  /* ---------- BUỔI TỐI ----------
     Mỗi màu có 3 vai: c = chữ, b = nền, v = viền. Trong CSS của bài, màu X được viết thành var(--n<vai>-X, X): ban ngày biến không có nên giữ nguyên X,
     buổi tối (html[data-dem="1"]) một bảng CSS riêng đặt giá trị cho các biến đó. Biến riêng của bài --x có thêm --x-nc, --x-nb, --x-nv. */
  const kho=new Map();let tam='',sh=null;
  const doc=n=>{const v=document.documentElement.style.getPropertyValue('--pv-'+n+'3').split(',').map(Number);return v.length===3?v:[58,48,34]};
  const lum=c=>{const f=c.map(x=>{x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
  const rgb=(h,s,l)=>{const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>Math.round(255*(l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)))));return[f(0),f(8),f(4)]};
  const x6=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tron=(a,b,t)=>a.map((x,i)=>Math.round(x+(b[i]-x)*t));
  const dem=(vai,n,c,a)=>{const N=VN().dem,the=x6(N.card),[h,s,l]=hsl(...c);
    if(vai==='c'){if(n==='ink'||n==='cac'||(s<.2&&l<.42))return x6(N.ink);if(n==='vang')return[255,217,138];if(n==='mut'||(s<.2&&l<.72))return x6(N.mut);let L=Math.max(l,.76),r;do{r=rgb(h,Math.min(s,.9),L);L+=.02}while(lum(r)<.5&&L<.98);return r}
    if(vai==='v'){if(l>.72||n==='nen')return tron(x6(N.line),l>.72&&s>.3?c:x6(N.line),.18);if(n==='ink'||n==='cac'||s<.2||l<.25)return a<1?[246,243,226]:x6(N.mut);return rgb(h,Math.min(s,.75),Math.max(.55,Math.min(l,.68)))}
    if(a<.5&&l>.8)return c;
    if(n==='nen')return x6(N.paper);if(n==='nen2'||(l>.965)||(s<.2&&l>.94))return the;if(s<.2&&l>.6)return x6(N.soft);
    if(l>.6){let r=tron(the,rgb(h,Math.min(s,.62),.36),l>.86?.36:.56);return r}
    if(l<.24)return tron(x6(N.paper),[0,0,0],.32);
    let L=Math.min(l,.42),r;do{r=rgb(h,Math.min(s,.72),L);L-=.01}while(lum(r)>.115&&L>.1);return r};
  const dong=(k,o)=>{const c=dem(o.vai,o.n,o.n?doc(o.n):o.c,o.a);return`${k}:${o.a<1?`rgba(${c},${o.a})`:`rgb(${c})`}`};
  const ghi=()=>{if(!tam||!sh)return;try{sh.sheet.insertRule(`@media screen{html[data-dem="1"]{${tam}}}`,sh.sheet.cssRules.length)}catch(e){}tam=''};
  const veDem=()=>{if(!VN())return;khoa('c','vang',null,1);if(!sh){sh=document.createElement('style');sh.id='pu-dem';sh.__pu=1;document.head.appendChild(sh)}tam='';let t='';for(const[k,o]of kho)t+=dong(k,o)+';';const N=VN().dem;
    sh.textContent=`@media screen{html[data-dem="1"]{${t}color-scheme:dark;color:${N.ink}}html[data-dem="1"] svg:has(text):not(.pu *){background:#fbf8ec;border-radius:14px;color:#3a3022}html[data-dem="1"] ::placeholder{color:${N.mut}}}`};
  const khoa=(vai,n,c,a)=>{const k=`--n${vai}-${n||c.map(x=>x.toString(16).padStart(2,'0')).join('')}${a<1?'a'+Math.round(a*100):''}`;if(!kho.has(k)){const o={vai,n,c,a};kho.set(k,o);if(sh)tam+=dong(k,o)+';'}return k};
  /* đọc một giá trị CSS, thay từng màu theo vai */
  const vaiGT=(v,vai)=>{let o='',i=0;while(i<v.length){const r=v.slice(i);let m;
    if(m=/^(?:url\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/i.exec(r)){o+=m[0];i+=m[0].length;continue}
    if(m=/^rgba\(\s*var\(--pv-(\w+)3\)\s*,\s*([\d.]+)\s*\)/.exec(r)){o+=`var(${khoa(vai,m[1],null,+m[2])},${m[0]})`;i+=m[0].length;continue}
    if(m=/^var\(--pv-(\w+)(?:\s*,[^()]*)?\)/.exec(r)){o+=`var(${khoa(vai,m[1],null,1)},${m[0]})`;i+=m[0].length;continue}
    if(m=/^var\(\s*(--[\w-]+)\s*/.exec(r)){let j=m[0].length,d=1;while(j<r.length&&d){if(r[j]==='(')d++;else if(r[j]===')')d--;j++}const tr=r.slice(m[0].length,j-1);o+=`var(${m[1]}-n${vai},var(${m[1]}${tr?vaiGT(tr,vai):''}))`;i+=j;continue}
    if(m=/^#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/i.exec(r)){let t=m[0].slice(1);if(t.length<5)t=[...t].map(c=>c+c).join('');const a=t.length>6?+(parseInt(t.slice(6),16)/255).toFixed(2):1;o+=a===0?m[0]:`var(${khoa(vai,null,x6('#'+t),a)},${m[0]})`;i+=m[0].length;continue}
    if(m=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/.exec(r)){const a=m[4]===undefined?1:+m[4]/(m[5]?100:1);o+=a===0?m[0]:`var(${khoa(vai,null,[+m[1],+m[2],+m[3]],a)},${m[0]})`;i+=m[0].length;continue}
    if(m=/^(white|black)\b/i.exec(r)){o+=`var(${khoa(vai,null,/w/i.test(m[0])?[255,255,255]:[0,0,0],1)},${m[0]})`;i+=m[0].length;continue}
    if(m=/^[\w-]+/.exec(r)){o+=m[0];i+=m[0].length;continue}
    o+=r[0];i++}return o};
  const tach=t=>{const o=[];let d=0,q='',b=0;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='\\')i++;else if(c===q)q='';continue}if(c==='"'||c==="'")q=c;else if(c==='(')d++;else if(c===')')d--;else if(c===';'&&!d){o.push(t.slice(b,i));b=i+1}}o.push(t.slice(b));return o};
  const DA=/var\(--(?:n[cbv]-|[\w-]+-n[cbv]\b)/,CO=/#|rgb|var\(|white|black/i;
  const VAI=[[/^(color|-webkit-text-fill-color|caret-color|text-decoration.*|-webkit-text-stroke.*)$/,'c'],[/^background(-color|-image)?$/,'b'],[/^(border|outline|column-rule).*/,'v']];
  /* tiêu đề màu đỏ của bài: buổi tối thành vàng ấm như ngoài trang chủ */
  const vai3=(t,td)=>{const cat=/background-clip:\s*text/.test(t);td=!KHUNG&&(td||/Fraunces/.test(t));return tach(t).map(k=>{const i=k.indexOf(':');if(i<0)return k;const p=k.slice(0,i).trim(),v=k.slice(i+1).trim();if(!CO.test(v)||DA.test(v))return k;
      if(p.startsWith('--')){if(p.startsWith('--pv-')||/-n[cbv]$/.test(p))return k;const im=/\s*!important$/.test(v)?' !important':'';const w=v.replace(/\s*!important$/,'');return ` ${p}: ${v};`+['c','b','v'].map(x=>` ${p}-n${x}: ${vaiGT(w,x)}${im}`).join(';')}
      for(const[r,x]of VAI)if(r.test(p))return ` ${p}: ${td&&x==='c'&&/^var\(--pv-redd?\)$/.test(v)?`var(--nc-vang,${v})`:vaiGT(v,cat&&x==='b'?'c':x)}`;return k}).join(';')};
  return{dam,veDem,ghi,ngay:v=>mem(mau(v)),mau,chu:(v,td)=>vai3(phong(mem(mau(v))),td)}})();
/* giao/ có theme và ánh sáng riêng theo từng bài chị giao nên không theo buổi tối */
const toiMau=()=>{document.documentElement.dataset.dem=!GIAO&&VN()&&VN().toi?1:0};
function retone(){
  const HAS=/#|rgb|var\(|white|black|font/;
  const doStyle=(st,td)=>{const t=st.cssText;if(!t||!HAS.test(t))return;const n=MAU.chu(t,td);if(n!==t)st.cssText=n};
  /* biến màu của bài: --ink:#4a1407 … trỏ về màu chữ đậm thì viền dùng biến đó cũng làm mềm */
  const bien=rs=>{for(const r of rs){if(r.style)for(const k of r.style)if(k.startsWith('--')&&k.indexOf('--pv-')&&!/-n[cbv]$/.test(k)){const v=MAU.mau(r.style.getPropertyValue(k)).trim();if(/^var\(--pv-(ink|cac)\)$/.test(v))MAU.dam.add(k);else MAU.dam.delete(k)}if(r.cssRules)bien(r.cssRules)}};
  const doRules=rs=>{for(const r of rs){if(r.style&&r.type!==5)doStyle(r.style,/(^|[\s>])h[1-3](\.[\w-]+)*\s*(,|$)/.test(r.selectorText||''));if(r.cssRules)doRules(r.cssRules)}};
  const done=new WeakSet();
  const sheets=()=>{for(const f of [bien,doRules])for(const sh of document.styleSheets){if(done.has(sh)||(sh.ownerNode&&sh.ownerNode.__pu))continue;try{f(sh.cssRules)}catch(e){}if(f===doRules)done.add(sh)}};
  const skip=e=>e===document.documentElement||(e.closest&&e.closest('.pu-bbar,.pu-txed'));/* ô màu bút ghi chú giữ đúng màu */
  const inl=root=>{(root.querySelectorAll?root.querySelectorAll('[style]'):[]).forEach(e=>{if(!skip(e))doStyle(e.style)});if(root.style&&!skip(root))doStyle(root.style)};
  sheets();inl(document.documentElement);MAU.veDem();toiMau();VN()&&VN().onChange(()=>{MAU.veDem();toiMau()});
  let busy=false;new MutationObserver(ms=>{if(busy)return;busy=true;try{sheets();for(const m of ms){if(m.type==='attributes'){if(m.target.style&&!skip(m.target))doStyle(m.target.style)}else m.addedNodes.forEach(n=>{if(n.nodeType===1)inl(n)})}MAU.ghi()}finally{busy=false}})
    .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
}

/* ---------- cảnh vườn mờ phía sau cả bài (theo vườn đang chọn, sáng / tối) ---------- */
function nenVuon(){const D=document.documentElement,b=document.body;if(GIAO||!VN()||!toneOn()||window.PU_GAMEMUSIC||D.hasAttribute('data-novuon'))return;
  let n=document.querySelector('.pu-nen');if(!n){n=document.createElement('div');n.className='pu pu-nen';n.setAttribute('aria-hidden','true');b.prepend(n);
    /* nền của <html> che mất nền của <body> thì bỏ, để màu nền bài nằm dưới cảnh vườn */
    if(!/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(b).backgroundColor))D.style.background='none'}
  n.style.backgroundImage=`url(${VN().goc}img/nen-${VN().st.v}-${VN().toi?'toi':'sang'}.webp)`}
/* ---------- dải vườn ở đầu bài: cuộn xuống là khuất, bấm vào người thì chào. Tắt ở Giáo viên → Khu vườn & nhạc, hoặc <html data-novuon> ---------- */
let boDai=null;
function daiVuon(){const b=document.body,D=document.documentElement;const muon=!GIAO&&VN()&&VN().st.canh==='on'&&toneOn()&&!window.PU_GAMEMUSIC&&!D.hasAttribute('data-novuon');
  if(!muon){if(boDai){boDai();boDai=null}return}if(boDai){boDai.ve();return}
  /* bài khoá khung vừa đúng màn hình thì không chèn, kẻo mất phần dưới */
  const cs=getComputedStyle(b);if(cs.overflowY==='hidden'||getComputedStyle(D).overflowY==='hidden'||/^(flex|inline-flex|grid)$/.test(cs.display)&&!/column/.test(cs.flexDirection))return;
  const d=document.createElement('div');d.className='pu pu-dai';d.style.margin=`-${cs.paddingTop} -${cs.paddingRight} 0 -${cs.paddingLeft}`;d.innerHTML='<div class="pu-canh"></div>';
  b.insertBefore(d,b.firstChild);const go=VN().canh(d.firstChild,'bai');
  /* luống hoa ở cuối bài */
  const c=document.createElement('div');c.className='pu pu-dat';c.setAttribute('aria-hidden','true');c.style.margin=`40px -${cs.paddingRight} -${cs.paddingBottom} -${cs.paddingLeft}`;const ve=()=>{c.innerHTML=VN().CH.ground(VN().st.v)};ve();VN().put();b.appendChild(c);boDai=()=>{go();d.remove();c.remove()};boDai.ve=ve}

/* ---------- ĐÚNG: cánh hoa, lá rơi · SAI: nhánh cây khô rơi, hai bạn nhỏ hiện ra trêu (vuon.js). Khi bật đồ Tết: tiền lì xì rơi · chú dê (tet.js) ----------
   Tự chạy khi bài gọi PU.sfx('ok'|'no'), hoặc khi ô vừa bấm bị đánh dấu đúng / sai bằng class.
   Tắt/bật ở nút tên góc dưới trái (pu-santa = trò trêu / chú dê, pu-lixi = tiền rơi). Bài có <html data-nosanta> thì không có trò trêu, chú dê. */
const goatOn=()=>!('nosanta' in document.documentElement.dataset)&&LS.get('pu-santa',true),lixiOn=()=>LS.get('pu-lixi',true);
function goat(){if(!goatOn())return;if(!coTet())return VN().mua();const t=T();if(t)t.goat()}
function lixi(n){if(!lixiOn())return;if(!coTet())return VN().dung(undefined,undefined,n);const t=T();if(t)t.money(n)}
P.santa=P.goat=goat;P.lixi=lixi;
addEventListener('pointerdown',e=>{lastTap=Date.now();tapEl=e.target},true);
/* bài tự có âm thanh riêng: nhìn class mới gắn vào ô vừa bấm */
const WRONG=/(^|[\s_-])(wrong|incorrect|bad|sai)($|[\s_-])/i,RIGHT=/^(correct|right|ok|good|dung|đúng|is-correct|is-right|opt-ok)$/i;
new MutationObserver(ms=>{const now=Date.now();if(now-lastTap>900)return;let ok=false;for(const m of ms){const el=m.target,o=(m.oldValue||'').split(/\s+/),c=typeof el.className==='string'?el.className:'';
  if(!el.closest||el.closest('.pu'))continue;const added=c.split(/\s+/).filter(k=>k&&!o.includes(k));if(!added.length)continue;
  if(added.some(k=>WRONG.test(k))){if(now-lastOk>500)goat();return}
  if(tapEl&&(el.contains(tapEl)||tapEl.contains(el))&&el!==document.body&&el!==document.documentElement&&added.some(k=>RIGHT.test(k)))ok=true}
  if(ok&&now-lastNo>900&&now-lastOk>900){lastOk=now;lixi(18)}})
  .observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});

/* ---------- NÚT ĐÓNG BẢNG GHI CHÚ luôn nằm trong màn hình (kể cả khi zoom trên iPad) ----------
   Hiện khi bảng riêng của bài (#nb) đang mở (bảng trong suốt của pu-kit không che bài nên không cần). Phím Esc cũng đóng. */
const BOARDS=[['#nb','[data-nact="close"]'],['#noteBoard','[data-act="close"],.close']];
function openBoardClose(){for(const [w,c] of BOARDS){const el=document.querySelector(w);if(!el||!el.getClientRects().length)continue;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)continue;const btn=el.querySelector(c);if(btn)return btn}return null}
const FOLLOW=[['.pu-board .pu-bbar','top'],['#nb .nbt','top'],['.pu-dock','bl'],['.pu-panel','bl2']];
function follow(){const vv=window.visualViewport;const s=vv?vv.scale:1,z=s>1.03;
  for(const [sel,at] of FOLLOW)document.querySelectorAll(sel).forEach(el=>{const st=el.style;
    if(!z){if(el.dataset.fol){['position','left','top','right','bottom','transform','width','transformOrigin','maxWidth','zIndex'].forEach(k=>st[k]='');delete el.dataset.fol}return}
    el.dataset.fol=1;const ox=vv.offsetLeft,oy=vv.offsetTop,w=vv.width,h=vv.height;
    st.position='fixed';st.left='0';st.top='0';st.right='auto';st.bottom='auto';st.transformOrigin='0 0';
    if(at==='top'){st.width=(w*s)+'px';st.zIndex='2147483100';st.transform=`translate(${ox}px,${oy}px) scale(${1/s})`}
    else{st.maxWidth=Math.max(200,w*s-24)+'px';const eh=el.offsetHeight,dk=document.querySelector('.pu-dock'),off=at==='bl2'?((dk?dk.offsetHeight:42)+24):12;st.transform=`translate(${ox+12/s}px,${oy+h-(eh+off)/s}px) scale(${1/s})`}})}
function boardFab(){
  const b=document.createElement('button');b.className='pu pu-fab';b.type='button';b.innerHTML='✕ Đóng bảng ghi chú';b.style.display='none';document.body.appendChild(b);
  const place=()=>{const vv=window.visualViewport;const s=vv?vv.scale:1,ox=vv?vv.offsetLeft:0,oy=vv?vv.offsetTop:0,w=vv?vv.width:innerWidth,h=vv?vv.height:innerHeight;
    const bw=b.offsetWidth||200,bh=b.offsetHeight||52;const dk=document.querySelector('.pu-dock'),dh=dk?dk.offsetHeight+14:0;b.style.transform=`translate(${ox+w/2-bw/(2*s)}px,${oy+h-(bh+18+dh)/s}px) scale(${1/s})`};
  const sync=()=>{try{follow()}catch(e){}const c=openBoardClose();const show=!!c;if((b.style.display!=='none')!==show)b.style.display=show?'block':'none';if(show)place()};
  b.addEventListener('click',e=>{e.stopPropagation();const c=openBoardClose();if(c)c.click();setTimeout(sync,50)});
  if(window.visualViewport){visualViewport.addEventListener('resize',sync);visualViewport.addEventListener('scroll',sync)}
  addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);
  addEventListener('keydown',e=>{if(e.key==='Escape'){const c=document.querySelector('.pu-board [data-x="close"]');if(c){c.click();setTimeout(sync,50)}}});
  new MutationObserver(()=>sync()).observe(document.body,{childList:true,subtree:false,attributes:true,attributeFilter:['class','style']});
  setInterval(sync,600);sync()}
/* Khoá mật khẩu mục Starters/Movers/Flyers (g 0,1,2): dùng chung mật khẩu 6 số của góc IELTS (chỉ lưu mã băm PBKDF2; đổi mật khẩu IELTS thì sinh lại YLE_K ở đây + index.html). Mở 1 lần → nhớ trên máy (pu-yle-ok). */
const YLE_K={s:'iv3g9+1mB/OijKIH45dZuA==',h:'bfa16c88012399ed8d2b4e6a4da9d908ffdad5cc7fd4d49305083dba5e382bc8',it:150000};
async function ylePinOk(p){try{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:Uint8Array.from(atob(YLE_K.s),c=>c.charCodeAt(0)),iterations:YLE_K.it},k,256);return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===YLE_K.h}catch(e){return false}}

const YLE_G=[0,1,2];
function yleLock(){return new Promise(done=>{
  if(GIAO)return done();
  const m=lessonMeta();if(!YLE_G.includes(+m.g)||m.g===''||m.g==null)return done();
  if(LS.get('pu-yle-ok',false))return done();
  const nm={0:'Starters',1:'Movers',2:'Flyers'}[+m.g];
  const box=el(`<div class="pu-ov"><div class="pu-card" style="text-align:center"><div style="font-size:54px;line-height:1">🔒</div><p class="pu-x">Mục ${nm}</p><h2>${esc(m.ten||document.title)}</h2>
   <p>Bài này cần mật khẩu của cô mới mở được.</p><input class="pu-in" id="puYP" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="Mật khẩu 6 số" style="text-align:center;letter-spacing:.3em">
   <div class="pu-row" style="justify-content:center"><button class="pu-btn main" id="puYGo">Mở bài →</button><a class="pu-btn" href="${ROOT}">← Trang chủ</a></div><p id="puYM" style="min-height:22px;font-weight:800;color:#c8161d"></p></div></div>`);
  document.body.appendChild(box);const inp=box.querySelector('#puYP'),msg=box.querySelector('#puYM');setTimeout(()=>inp.focus(),50);
  const go=async()=>{const v=inp.value.trim();if(!v){msg.textContent='Nhập mật khẩu nha!';return}msg.textContent='Đang kiểm tra…';
    const ok=await ylePinOk(v);
    if(!ok){msg.textContent='Sai mật khẩu rồi.';try{SFX.no&&SFX.no()}catch(e){}inp.select();return}
    LS.set('pu-yle-ok',true);box.remove();done()};
  box.querySelector('#puYGo').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
})}
async function boot(){
  if(!window.PU_CONFIG)await loadScript(ROOT+'config.js');
  if(!window.CHUNG)await loadScript(ROOT+'pu-chung.js'+DOI);if(window.CHUNG&&!GIAO)CHUNG.tai();
  if(!window.PU_LESSONS)await loadScript(ROOT+'lessons.js');
  if(!window.TET)await loadScript(ROOT+'tet.js'+DOI);if(!VN())await loadScript(ROOT+'vuon/vuon.js'+DOI);if(window.CHUNG)CHUNG.ap();mount();try{tetDeco()}catch(e){}if(VN())VN().onChange(()=>{try{tetDeco();nenVuon();daiVuon()}catch(e){}});if(toneOn())try{retone()}catch(e){console.error(e)}try{nenVuon()}catch(e){}HIEN();
  /* xuất PDF / ảnh phiếu bài tập lúc buổi tối: vẫn ra giấy trắng */
  if(window.html2canvas&&!html2canvas.pu){const g=window.html2canvas;let n=0;window.html2canvas=async(...a)=>{const D=document.documentElement;n++;D.dataset.dem=0;try{return await g(...a)}finally{if(!--n)toiMau()}};window.html2canvas.pu=1}
  await yleLock();
  await gate();
  try{daiVuon()}catch(e){}
  if(!GIAO)post(row('Vào bài'));
  try{nameSwap()}catch(e){}
  try{chuTet()}catch(e){}
  TK='pu-thidua-'+LID+(P.cls?'-'+P.cls:'');
  try{document.dispatchEvent(new CustomEvent('pu:ready',{detail:{mode:P.mode,name:P.name,roster:P.roster.slice(),cls:P.cls}}))}catch(e){}
  for(const s of LOAD)await loadScript(new URL(s,location.href).href);
  if(GIAO)return;
  dock();freshFiles();try{boardFab()}catch(e){}try{inkBoot()}catch(e){}
  if(!window.PU_GAMEMUSIC){await loadMusic();if(window.PUM){PUM.onChange(muSync);muSync();PUM.start()}} /* thế giới game có nhạc riêng (sw-bgm.js) */
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
