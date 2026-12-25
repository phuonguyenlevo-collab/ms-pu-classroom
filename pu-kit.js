/* =====================================================================
   PU-KIT · bộ công cụ chung cho mọi bài trong Ms.Uyên (Pu) Classroom
   - Hỏi tên học sinh trước khi vào bài (hoặc chế độ cả lớp)
   - Ghi nhận lượt vào bài + điểm nộp bài về Google Sheet của cô
   - Đồng hồ đếm ngược, gọi tên ngẫu nhiên chia đều, bảng ghi chú giảng bài
   - Âm thanh Noel thống nhất
   Cách gắn vào một bài:
   <script src="../pu-kit.js" data-id="MÃ_BÀI" [data-load="data.js,app.js"] [data-tools="board"]></script>
   ===================================================================== */
(function(){
const ME=document.currentScript;
const ROOT=new URL('.',ME.src).href;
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
     Câu nào có mp3 thì phát mp3 thay giọng máy; không có thì vẫn dùng giọng máy như cũ. */
  const VK=t=>String(t||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/[’‘]/g,"'").toLowerCase().replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').replace(/^[\s']+|[\s']+$/g,'');
  const VH=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
  let VS=null,VB='',KQ=[],KA=null,KU=null;
  try{const id=document.currentScript&&document.currentScript.dataset;if(id&&id.voice!=null&&id.id){VB=new URL('voice/'+id.id+'/',document.currentScript.src).href;
    const sc=document.createElement('script');sc.src=VB+'list.js';sc.onload=()=>{VS=new Set(window.PU_VOICE||[])};document.head.appendChild(sc)}}catch(e){}
  const kStop=()=>{KQ=[];const a=KA,u=KU;KA=KU=null;if(a){a.onended=a.onerror=null;try{a.pause()}catch(e){}}if(u)ev(u,'end')};
  function kNext(){if(KA)return;const u=KQ.shift();if(!u)return;const h=VH(VK(u.text));
    if(!VS||!VS.has(h)){speakSys(u);return}
    const a=new Audio(VB+h+'.mp3');KA=a;KU=u;a.volume=Math.max(0,Math.min(1,u.volume==null?1:u.volume));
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

const LID=ME.dataset.id||'';
const LOAD=(ME.dataset.load||'').split(',').map(s=>s.trim()).filter(Boolean);
const TOOLS=(ME.dataset.tools||'timer,random,board').split(',').map(s=>s.trim());
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const loadScript=src=>new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=r;document.head.appendChild(s)});

/* ---------- âm thanh Noel dùng chung ---------- */
let AC=null;
const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function tone(f,t,d,v,type){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.015);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(c.destination);o.start(T);o.stop(T+d+.05)}
const bell=(f,t,d=.6,v=.16)=>{tone(f,t,d,v);tone(f*2.76,t,d*.5,v*.22);tone(f*5.4,t,d*.25,v*.08)};
function jingle(t,d){const c=ac();if(!c)return;const n=Math.floor(c.sampleRate*.05),b=c.createBuffer(1,n,c.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);for(let x=0;x<d;x+=.09){const s=c.createBufferSource(),hp=c.createBiquadFilter(),g=c.createGain();s.buffer=b;hp.type='highpass';hp.frequency.value=6500;g.gain.value=.18;s.connect(hp);hp.connect(g);g.connect(c.destination);s.start(c.currentTime+t+x)}}
/* ---------- nhạc nền: dùng chung pu-music.js (hộp nhạc hoặc YouTube + âm lượng) ---------- */
const muLabel=()=>window.PUM&&PUM.on()?'🎵 Nhạc: bật':'🔇 Nhạc: tắt';
const muSync=()=>document.querySelectorAll('.pu-mu').forEach(b=>{b.textContent=muLabel();b.setAttribute('aria-pressed',!!(window.PUM&&PUM.on()))});
function loadMusic(){return new Promise(r=>{if(window.PUM)return r();const x=document.createElement('script');x.src=ROOT+'pu-music.js';x.onload=()=>r();x.onerror=()=>r();document.head.appendChild(x)})}
function musicP(){if(!window.PUM)return;const p=openPanel(`<button class="pu-px" data-x="close" aria-label="Đóng">✕</button><h3>🎶 Nhạc nền</h3>${PUM.panelHTML()}<div class="pu-row"><button class="pu-btn main" data-x="close">Xong · Đóng</button></div>`);PUM.bindPanel(p);p.addEventListener('click',e=>{if(e.target.closest('[data-x="close"]'))closePanel()})}
const SFX={
 tap(){bell(1568,0,.3,.1)},
 pick(){[784,988,1175,1568].forEach((f,i)=>bell(f,i*.08,.5,.13));jingle(0,.5)},
 ok(){[1047,1319,1568,2093].forEach((f,i)=>bell(f,i*.07,.55,.13));jingle(0,.35)},
 win(){[[659,0],[659,.14],[659,.28],[659,.5],[659,.64],[659,.78],[659,1],[784,1.14],[523,1.28],[587,1.42],[659,1.56]].forEach(([f,t])=>bell(f,t,.45,.15));jingle(0,1.8)},
 no(){bell(523,0,.35,.12);bell(415,.16,.5,.12);tone(196,.05,.4,.08,'triangle');try{santa()}catch(e){}},
 end(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>bell(f,i*.16,.7,.18));jingle(0,1.4)}
};

/* ---------- gửi dữ liệu về Google Sheet ---------- */
const CFG=()=>window.PU_CONFIG||{};
const DEFNAME=()=>CFG().defaultName||'Cục Dàng';
function lessonMeta(){const all=LS.get('pu-lessons-cache',null)||window.PU_LESSONS||[];return all.find(x=>x.id===LID)||(window.PU_LESSONS||[]).find(x=>x.id===LID)||{id:LID,ten:document.title,g:''}}
async function post(row){const url=CFG().scriptUrl;const q=LS.get('pu-queue',[]);q.push(row);
  if(!url){LS.set('pu-queue',q.slice(-300));return false}
  const keep=[];for(const r of q){try{await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'log',row:r}),keepalive:true})}catch(e){keep.push(r)}}
  LS.set('pu-queue',keep.slice(-300));return keep.length===0}
function row(type,extra){const m=lessonMeta();return Object.assign({t:new Date().toISOString(),ten:P.name,id:LID,bai:m.ten||document.title,khoi:m.g!=null?m.g:'',loai:type,che_do:P.mode==='group'?'Cả lớp':'Cá nhân'},extra||{})}

/* ---------- trạng thái ---------- */
const P=window.PU={music:v=>window.PUM&&(v===undefined?PUM.toggle():PUM.set(!!v)),name:'',mode:'solo',roster:[],cls:'',start:Date.now(),sfx:k=>{try{SFX[k]&&SFX[k]()}catch(e){}},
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
.pu-px{position:sticky;top:0;float:right;width:40px;height:40px;margin:-6px -6px 0 8px;border:2.5px solid #3a1806;border-radius:50%;background:#fff;font-weight:900;font-size:18px;cursor:pointer;z-index:2}
.pu-px:hover{background:#8f0500;color:#fff}

.pu-fab{position:fixed;left:0;top:0;z-index:2147483200;transform-origin:0 0;min-height:52px;padding:10px 22px;border:3px solid #3a1806;border-radius:999px;background:#8f0500;color:#ffecc5;font:900 18px/1 "Be Vietnam Pro",system-ui,sans-serif;box-shadow:3px 3px 0 #3a1806;cursor:pointer;white-space:nowrap;touch-action:manipulation}
.pu-fab:active{translate:2px 2px;box-shadow:1px 1px 0 #3a1806}

.pu-santa{position:fixed;right:2vw;bottom:0;z-index:2147483300;pointer-events:none;transform:translateY(110%)}
.pu-santa>svg{display:block;width:100%;height:auto;overflow:visible}
.pu-sa-say{position:absolute;right:70%;top:4%;white-space:nowrap;background:#fffbe9;color:#562400;border:3px solid #562400;border-radius:18px 18px 4px 18px;padding:6px 14px;font:900 italic 18px/1.2 "Be Vietnam Pro",system-ui;box-shadow:3px 3px 0 #562400;opacity:0;transform:scale(.5);transform-origin:right bottom;transition:opacity .2s,transform .25s cubic-bezier(.3,1.6,.6,1)}
.pu-sa-say.on{opacity:1;transform:scale(1)}
.pu-sb{position:fixed;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 40%,#e4efe7 75%,#c8ddcf);box-shadow:0 2px 6px rgba(58,24,6,.25);z-index:2147483301;pointer-events:none}
.pu-splat{position:fixed;z-index:2147483299;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(58,24,6,.18))}
.pu-splat svg{width:100%;height:100%;display:block}

.pu,.pu *{box-sizing:border-box;font-family:"Be Vietnam Pro",system-ui,sans-serif}
.pu-ov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(2,48,28,.55);backdrop-filter:blur(4px)}
.pu-card{width:min(520px,100%);max-height:92vh;overflow:auto;background:#fff;color:#3a1806;border:3px solid #3a1806;border-radius:22px;box-shadow:8px 8px 0 #3a1806;padding:22px}
.pu-card h2{margin:0;font:900 italic clamp(26px,4vw,34px)/1.1 "Be Vietnam Pro";letter-spacing:-.02em}
.pu-card .pu-x{font:700 22px/1 "Mountains of Christmas",cursive;color:#8f0500;margin:0 0 6px}
.pu-card p{margin:8px 0;color:#4d5a4f;font-size:15px}
.pu-in{width:100%;min-height:54px;border:3px solid #3a1806;border-radius:14px;padding:8px 16px;font-size:20px;font-weight:800;margin:12px 0}
.pu-ta{width:100%;min-height:180px;border:3px solid #3a1806;border-radius:14px;padding:10px 14px;font-size:16px;font-weight:600;line-height:1.5}
.pu-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:8px 18px;border:3px solid #3a1806;border-radius:14px;background:#fff;color:#3a1806;font-weight:900;font-size:15px;cursor:pointer;box-shadow:3px 3px 0 #3a1806}
.pu-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #3a1806}
.pu-btn.main{background:#02301c;color:#fff}.pu-btn.lime{background:#ffecc5}.pu-btn.red{background:#8f0500;color:#fff}
.pu-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}
.pu-two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.pu-pick{display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px 10px;border:3px solid #3a1806;border-radius:18px;background:#fff;cursor:pointer;box-shadow:4px 4px 0 #3a1806;text-align:center;width:100%}
.pu-pick:hover{background:#ffecc5;transform:translate(-2px,-2px);box-shadow:6px 6px 0 #3a1806}
.pu-pick b{font:900 italic 21px/1.15 "Be Vietnam Pro"}.pu-pick small{font-size:13px;color:#4d5a4f;font-weight:600}
.pu-ic{font-size:40px;line-height:1}
.pu-cont{flex-direction:row;justify-content:space-between;background:#ffecc5;padding:12px 16px;margin-top:6px}.pu-cont b{font-size:17px}
.pu-open{margin:4px 0 10px;padding:10px 12px;border:2.5px dashed #8f0500;border-radius:16px;background:#fffbe9}.pu-open small{font-weight:600;opacity:.75}.pu-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.pu-chips .pu-cont{flex:1 1 180px;margin:0}.pu-cc{padding:4px 12px;border:2px solid #3a1806;border-radius:999px;background:#ffecc5;font-weight:800;cursor:pointer}.pu-dock .pu-end{background:#044529;color:#fff}
.pu-cnt{font-weight:800;color:#4d5a4f;font-size:14px}
@media(max-width:480px){.pu-two{grid-template-columns:1fr}}
.pu-link{background:none;border:0;color:#02301c;font-weight:800;text-decoration:underline;cursor:pointer;font-size:14px;padding:6px 0}
.pu-dock{position:fixed;left:12px;bottom:12px;z-index:2147482000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100vw - 24px)}
.pu-dock button{min-height:42px;padding:6px 12px;border:2.5px solid #3a1806;border-radius:999px;background:#fff;color:#3a1806;font-weight:800;font-size:13.5px;cursor:pointer;box-shadow:2px 2px 0 #3a1806}
.pu-dock .pu-me{background:#ffecc5}.pu-dock .pu-fl{background:#ffecc5}.pu-dock .pu-mu[aria-pressed="true"]{background:#ffecc5}.pu-dock .pu-tg{background:#02301c;color:#fff}
.pu-dock.min button:not(.pu-tg){display:none}
.pu-panel{position:fixed;left:12px;bottom:66px;z-index:2147482500;width:min(380px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:#fff;color:#3a1806;border:3px solid #3a1806;border-radius:18px;box-shadow:6px 6px 0 #3a1806;padding:16px}
.pu-panel h3{margin:0 0 8px;font:900 italic 20px/1.1 "Be Vietnam Pro"}
.pu-clock{position:fixed;top:12px;right:12px;z-index:2147482000;border:3px solid #3a1806;border-radius:16px;background:#02301c;color:#ffecc5;padding:6px 16px;font:900 italic 34px/1 "Be Vietnam Pro";box-shadow:4px 4px 0 #3a1806;cursor:pointer}
.pu-clock.warn{background:#8f0500;color:#fff;animation:pu-bl 1s infinite}
@keyframes pu-bl{50%{transform:scale(1.06)}}
.pu-big{font:900 italic clamp(36px,8vw,72px)/1.05 "Be Vietnam Pro";text-align:center;margin:14px 0;color:#8f0500;word-break:break-word}
.pu-names{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.pu-names span{border:2px solid #3a1806;border-radius:999px;padding:2px 10px;font-weight:700;font-size:13px;cursor:pointer}
.pu-names span.done{background:#ffecc5}.pu-names span.off{opacity:.35;text-decoration:line-through}
.pu-panel.wide{width:min(560px,calc(100vw - 24px));max-height:78vh}
.pu-lb{display:grid;gap:6px;margin:6px 0}
.pu-li{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(40px,1fr) 38px 40px 38px auto;align-items:center;gap:6px;padding:4px 6px;border:2px solid #3a1806;border-radius:12px;background:#fff}
.pu-li.cur{background:#ffecc5;outline:3px solid #8f0500}.pu-li.off{opacity:.4}
.pu-nm{border:0;background:none;text-align:left;font-weight:800;font-size:15px;cursor:pointer;padding:6px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pu-bar{height:10px;border-radius:99px;background:#fff4dc;overflow:hidden}.pu-bar i{display:block;height:100%;background:#044529;border-radius:99px}
.pu-pm{width:38px;height:38px;border:2.5px solid #3a1806;border-radius:10px;background:#f7e3de;font:900 20px/1 "Be Vietnam Pro";cursor:pointer}.pu-pm.plus{background:#ffecc5}
.pu-pt{text-align:center;font:900 italic 20px/1 "Be Vietnam Pro"}
.pu-off{border:0;background:none;color:#4d5a4f;font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline}
.pu-dock .pu-hot{background:#8f0500;color:#fff}
.pu-call{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483050;background:#fff;border:4px solid #3a1806;border-radius:26px;box-shadow:10px 10px 0 #3a1806;padding:20px 40px;text-align:center;cursor:pointer}
.pu-call small{display:block;font:700 22px/1 "Mountains of Christmas",cursive;color:#044529}
.pu-call b{display:block;font:900 italic clamp(44px,8vw,96px)/1.05 "Be Vietnam Pro";color:#8f0500}
.pu-call.pop{animation:pu-pop .35s ease-out}@keyframes pu-pop{from{transform:translate(-50%,-50%) scale(.6)}}
@media(max-width:480px){.pu-li{grid-template-columns:minmax(0,1fr) 34px 34px 34px;}.pu-bar,.pu-off{display:none}}
.pu-lights{position:fixed;top:0;left:0;right:0;height:18px;z-index:2147481000;pointer-events:none;background:radial-gradient(ellipse 60% 14px at 50% -6px,transparent 70%,#044529 72%,#044529 82%,transparent 84%) 0 0/46px 18px}
.pu-lights i{position:absolute;inset:0;background:radial-gradient(circle at 23px 12px,#8f0500 0 4px,transparent 5px) 0 0/138px 18px,radial-gradient(circle at 69px 12px,#c8913a 0 4px,transparent 5px) 0 0/138px 18px,radial-gradient(circle at 115px 12px,#2F6FB0 0 4px,transparent 5px) 0 0/138px 18px;animation:pu-tw 1.6s ease-in-out infinite}
.pu-lights i+i{background:radial-gradient(circle at 23px 12px,#044529 0 4px,transparent 5px) 69px 0/138px 18px,radial-gradient(circle at 69px 12px,#fff 0 4px,transparent 5px) 69px 0/138px 18px;animation-delay:-.8s}
@keyframes pu-tw{50%{opacity:.25}}
.pu-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147480500}
@media (prefers-reduced-motion:reduce){.pu-lights i{animation:none}}
.pu-ink{position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147481800;pointer-events:none;touch-action:none}
.pu-ink.draw{pointer-events:auto;cursor:crosshair}
.pu-ink.white{background:#fff}
.pu-board{position:fixed;left:0;right:0;bottom:62px;z-index:2147482800;display:flex;justify-content:center;pointer-events:none;padding:0 8px}
.pu-board.top{bottom:auto;top:22px}
.pu-bbar{pointer-events:auto;display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:center;max-width:100%;padding:5px 7px;background:#02301c;border:3px solid #3a1806;border-radius:18px;box-shadow:4px 4px 0 #3a1806}
.pu-bbar button{display:inline-flex;align-items:center;justify-content:center;gap:3px;line-height:1;margin:0;min-height:38px;min-width:38px;padding:3px 8px;border:2.5px solid #3a1806;border-radius:12px;background:#fff;color:#3a1806;font-weight:800;font-size:13.5px;cursor:pointer;touch-action:manipulation;white-space:nowrap}
.pu-bbar button.on{outline:3px solid #ffecc5;outline-offset:1px;background:#ffecc5}
.pu-bbar .sw{width:34px;min-width:34px;padding:0}.pu-bbar .sw.on{outline-color:#fff}
.pu-bbar .mode{background:#8f0500;color:#fff;min-width:112px}
.pu-bbar .mode.int{background:#c9f56b;color:#3a1806}
.pu-bbar .cl{background:#ffecc5}
.pu-bbar i{width:1px;align-self:stretch;margin:4px 1px;background:#ffecc5;opacity:.35}
.pu-notes{position:fixed;right:12px;top:70px;z-index:2147482700;width:min(360px,40vw);height:50vh;border:3px solid #3a1806;border-radius:16px;background:#fffbe9;padding:12px;font:600 20px/1.5 "Be Vietnam Pro";resize:both;box-shadow:5px 5px 0 #3a1806}
.pu-toast{pointer-events:none;position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483100;background:#3a1806;color:#ffecc5;border-radius:999px;padding:10px 20px;font-weight:900;box-shadow:0 6px 20px rgba(58,24,6,.25)}
@media(max-width:600px){.pu-notes{width:calc(100% - 24px);height:40%;top:auto;bottom:12px}.pu-dock button{padding:6px 10px;font-size:12.5px}}
`;
function mount(){
  if(!document.getElementById('pu-font')){const l=document.createElement('link');l.id='pu-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,600;0,800;0,900;1,900&family=Mountains+of+Christmas:wght@700&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
}
const el=(h)=>{const d=document.createElement('div');d.className='pu';d.innerHTML=h;document.body.appendChild(d);return d};
let toastT;function toast(t){let d=document.querySelector('.pu-toast');if(!d){d=document.createElement('div');d.className='pu pu-toast';document.body.appendChild(d)}d.textContent=t;d.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>d.style.display='none',2600)}
P.toast=toast;


/* ---------- trang trí Noel chung: dây đèn + tuyết nhẹ ---------- */
function noelDeco(){
  if(!document.querySelector('.pu-lights')){const l=document.createElement('div');l.className='pu pu-lights';l.innerHTML='<i></i><i></i>';document.body.appendChild(l)}
  const hasOwnSnow=!!document.querySelector('[class*="snow"],[id*="snow"]');
  let on=LS.get('pu-snow-lesson',!hasOwnSnow);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)on=false;
  const cv=document.createElement('canvas');cv.className='pu pu-snow';document.body.appendChild(cv);const cx=cv.getContext('2d');
  let W=0,H=0,F=[],mx=-999,my=-999;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
  const mk=y=>({x:Math.random()*W,y:y===undefined?Math.random()*H:y,r:1.2+Math.random()*2.6,vy:.35+Math.random()*.8,vx:0,ph:Math.random()*6.3});
  size();for(let i=0;i<(W<600?28:55);i++)F.push(mk());
  addEventListener('resize',size);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
  const tick=()=>{cx.clearRect(0,0,W,H);if(on){cx.fillStyle='#fff';cx.strokeStyle='rgba(74,130,190,.4)';for(const f of F){f.ph+=.012;const dx=f.x-mx,dy=f.y-my,d=Math.hypot(dx,dy);if(d<90&&d>0)f.vx+=dx/d*(1-d/90);f.vx*=.93;f.x+=Math.sin(f.ph)*.3+f.vx;f.y+=f.vy;if(f.y>H+8)Object.assign(f,mk(-8));if(f.x<-8)f.x=W+6;if(f.x>W+8)f.x=-6;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();cx.stroke()}}requestAnimationFrame(tick)};tick();
  P.snow=v=>{on=v==null?!on:v;LS.set('pu-snow-lesson',on);return on};P.snowOn=()=>on;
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

/* ---------- cổng vào bài: Lớp đông / Lớp 1 học sinh ---------- */
const rosterKey=()=>'pu-roster';
const SS={get(k,d){try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function gate(){return new Promise(done=>{
  const m=lessonMeta();const last=LS.get('pu-name','');const sess=SS.get('pu-session',null);
  const fin=(name,mode,roster,cls)=>{cls=String(cls||(mode==='solo'?name:'Lớp đông')).trim();P.name=name;P.mode=mode;P.roster=roster;P.cls=cls;window.PU_STUDENT=name;window.PU_MODE=mode;window.PU_ROSTER=roster;window.PU_CLASS=cls;SS.set('pu-session',{name,mode,roster,cls});openMark();box.remove();SFX.pick();done()};
  const open=Object.entries(LS.get(OPK(),{})).sort((a,b)=>b[1].t-a[1].t);const clsL=LS.get('pu-classes',[]);
  const ago=t=>{const d=Math.round((Date.now()-t)/864e5);return d<1?'hôm nay':d===1?'hôm qua':d+' ngày trước'};
  const box=el(`<div class="pu-ov"><div class="pu-card">
   <p class="pu-x">Merry Christmas!</p><h2>${esc(m.ten||document.title)}</h2>
   <div id="puS1"><p>Hôm nay cô dạy lớp nào?</p>
    ${open.length?`<div class="pu-open"><b>📌 Đang học dở bài này</b> <small>(bấm để vào lại đúng chỗ đang học)</small><div class="pu-chips">${open.map(([c,v],i)=>`<button class="pu-pick pu-cont" data-k="op" data-i="${i}"><b>${v.mode==='group'?'👨‍👩‍👧‍👦 ':'⭐ '}${esc(c)}</b><small>${v.mode==='group'?v.roster.length+' HS · ':''}${ago(v.t)}</small></button>`).join('')}</div></div>`:''}
    ${sess&&!open.some(([c])=>c===sess.cls)?`<button class="pu-pick pu-cont" data-k="cont"><b>Tiếp tục như bài trước</b><small>${sess.mode==='group'?esc(sess.cls||'Lớp đông')+' · '+sess.roster.length+' học sinh':'Lớp 1 học sinh · '+esc(sess.name)}</small></button>`:''}
    <div class="pu-two"><button class="pu-pick" data-k="group"><span class="pu-ic">👨‍👩‍👧‍👦</span><b>Lớp đông</b><small>Cô nhập tên HS hôm nay · random · thi đua</small></button>
    <button class="pu-pick" data-k="solo"><span class="pu-ic">⭐</span><b>Lớp 1 học sinh</b><small>Nhập tên em đó · nộp bài cho cô</small></button></div></div>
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
  const $b=s=>box.querySelector(s),show=n=>['puS1','puS2','puS3'].forEach((id,i)=>$b('#'+id).style.display=i===n?'block':'none');
  const inp=$b('#puName'),ta=$b('#puRoster');
  const cnt=()=>{$b('#puCnt').textContent=ta.value.split('\n').filter(x=>x.trim()).length+' học sinh'};ta.oninput=cnt;
  box.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(!k)return;SFX.tap();const v=k.dataset.k;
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
async function freshFiles(){const url=CFG().scriptUrl;if(!url||!LID)return;try{const r=await fetch(url+'?action=lessons');const j=await r.json();const m=(j.lessons||[]).find(x=>x.id===LID);if(!m)return;FRESH=m;
  const d=document.querySelector('.pu-dock');if(!d)return;let b=d.querySelector('.pu-fl');const n=lessonFiles().length;
  if(!n){if(b)b.remove();return}if(!b){b=document.createElement('button');b.dataset.a='files';b.className='pu-fl';const sub=d.querySelector('[data-a="submit"]');d.insertBefore(b,sub)}b.textContent='📥 Tài liệu ('+n+')'}catch(e){}}
function meP(){const p=openPanel(`<h3>${P.mode==='group'?'Cả lớp đang làm':'Xin chào '+esc(P.name)+'!'}</h3><p>Bài: ${esc(lessonMeta().ten||'')}</p><div class="pu-row"><button class="pu-btn" data-x="change">Đổi tên / chế độ</button><button class="pu-btn" data-x="snow">${P.snowOn&&P.snowOn()?'Tắt tuyết':'Bật tuyết'}</button><button class="pu-btn" data-x="santa">${santaOn()?'🎅 Tắt ông Noel ném tuyết':'🎅 Bật ông Noel ném tuyết'}</button><button class="pu-btn" data-x="close">Đóng</button></div>`);
  p.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;if(x.dataset.x==='change'){try{sessionStorage.removeItem('pu-session')}catch(e){}location.reload()}else if(x.dataset.x==='snow'){P.snow();meP()}else if(x.dataset.x==='santa'){LS.set('pu-santa',!santaOn());if(santaOn())santa();meP()}else closePanel()}}

/* đồng hồ */
const TM=LS.get('pu-timer-'+LID,{dur:600,left:600,end:null});let tmI=null,clockEl=null;
const fmt=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const left=()=>TM.end?(TM.end-Date.now())/1000:TM.left;
function tick(){const l=left();if(!clockEl){clockEl=el('<div class="pu-clock" title="Bấm để mở đồng hồ"></div>').firstElementChild;clockEl.onclick=timerP}
  clockEl.textContent=fmt(l);clockEl.classList.toggle('warn',TM.end&&l<=60);const d=document.getElementById('puTd');if(d)d.textContent=fmt(l);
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
const INK={strokes:[],hist:[],open:false,draw:true,tool:'pen',col:'#e63946',size:6,white:false,hide:false,cv:null,cx:null,w:null,ta:null,raf:0,cache:new Map()};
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
function sDraw(cx,s,b){const p=s.p,n=p.length;if(!n)return;cx.save();
  if(b.clip){cx.beginPath();cx.rect(b.clip[0],b.clip[1],b.clip[2]-b.clip[0],b.clip[3]-b.clip[1]);cx.clip()}
  cx.globalAlpha=s.t==='hl'?.35:1;cx.strokeStyle=cx.fillStyle=s.c;cx.lineWidth=s.w;cx.lineCap='round';cx.lineJoin='round';
  if(n<=2){cx.beginPath();cx.arc(p[0]+b.x,p[1]+b.y,s.w/2,0,7);cx.fill()}
  else{cx.beginPath();cx.moveTo(p[0]+b.x,p[1]+b.y);for(let i=2;i<n;i+=2)cx.lineTo(p[i]+b.x,p[i+1]+b.y);cx.stroke()}
  cx.restore()}
function inkDraw(){INK.raf=0;const cv=INK.cv,cx=INK.cx;if(!cv)return;
  const W=cv.clientWidth,H=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);if(INK.hide)return;
  const L=new Map();for(const s of INK.strokes){let b=L.get(s.a);if(b===undefined){b=aBase(s.a);L.set(s.a,b)}if(b)sDraw(cx,s,b)}}
const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-ax-t*dx,py-ay-t*dy)};
function erase(x,y){const R=INK.size*2+8,L=new Map();let did=false;
  INK.strokes=INK.strokes.filter(s=>{let b=L.get(s.a);if(b===undefined){b=aBase(s.a);L.set(s.a,b)}if(!b)return true;const p=s.p,rr=R+s.w/2;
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
    e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}
    const x=e.clientX,y=e.clientY;G={kind:INK.tool==='er'?'er':'draw',id:e.pointerId,type:e.pointerType,x0:x,y0:y,t0:Date.now(),moved:0,did:false};
    INK.hist.push(INK.strokes.slice());if(INK.hist.length>60)INK.hist.shift();
    if(G.kind==='draw'){let k='W',b={x:0,y:0};if(!INK.white){const a=pickA(x,y);k=aPath(a);if(k!=='D')INK.cache.set(k,a);b=aBase(k)||b}
      G.b=b;G.s={a:k,t:INK.tool,c:INK.col,w:INK.tool==='hl'?INK.size*3:INK.size,p:[r1(x-b.x),r1(y-b.y)]};INK.strokes.push(G.s);req()}
    else G.did=erase(x,y)});
  cv.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'&&tp.has(e.pointerId)){tp.set(e.pointerId,[e.clientX,e.clientY]);
      if(G&&G.kind==='pan'){const c=cen(),dx=c[0]-G.c[0],dy=c[1]-G.c[1];G.c=c;scrollBy2(scroller(G.t,-dy),-dx,-dy);return}}
    if(!G||G.id!==e.pointerId)return;const x=e.clientX,y=e.clientY;G.moved=Math.max(G.moved,Math.hypot(x-G.x0,y-G.y0));
    let list=e.getCoalescedEvents?e.getCoalescedEvents():null;if(!list||!list.length)list=[e];
    if(G.kind==='draw'){const p=G.s.p;for(const c of list){const px=r1(c.clientX-G.b.x),py=r1(c.clientY-G.b.y);if(Math.abs(px-p[p.length-2])+Math.abs(py-p[p.length-1])>=1.5)p.push(px,py)}req()}
    else for(const c of list)if(erase(c.clientX,c.clientY))G.did=true});
  const end=e=>{
    if(e.pointerType==='touch'&&tp.has(e.pointerId)){tp.delete(e.pointerId);if(G&&G.kind==='pan'){if(!tp.size)G=null;else panStart();return}}
    if(!G||G.id!==e.pointerId)return;const g=G;G=null;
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
function inkMode(){const cv=INK.cv;if(!cv)return;const dr=INK.white||(INK.open&&INK.draw);cv.classList.toggle('draw',dr);cv.classList.toggle('white',INK.white);
  const w=INK.w;if(!w)return;const m=w.querySelector('[data-x="mode"]');m.classList.toggle('int',!dr);m.textContent=dr?'✏️ Đang vẽ':'👆 Bấm bài';m.title=dr?'Bấm để tắt bút, thao tác bài như bình thường (nét vẫn giữ)':'Bấm để vẽ tiếp';
  w.querySelector('[data-x="white"]').textContent=INK.white?'⬜ Bỏ bảng trắng':'⬜ Bảng trắng';const hd=w.querySelector('[data-x="hide"]');hd.textContent=INK.hide?'🙈 Hiện nét':'👁 Ẩn';hd.title=INK.hide?'Hiện lại nét vẽ':'Ẩn tạm nét vẽ';req()}
function inkClose(){INK.open=false;INK.white=false;if(INK.ta){LS.set(NOTE_K,{notes:INK.ta.value});INK.ta.remove();INK.ta=null}if(INK.w){INK.w.parentNode.remove();INK.w=null}inkMode()}
/* bảng ghi chú giảng bài */
function board(){closePanel();inkLayer();if(INK.open){inkClose();return}
  INK.open=true;INK.draw=true;INK.hide=false;
  const B=(INK.tool),S=INK.size;
  const w=el(`<div class="pu-board${LS.get('pu-bbar-top',false)?' top':''}"><div class="pu-bbar">
  <button data-x="mode" class="mode"></button><i></i>
  ${['#e63946','#1f6fd0','#1f9a5a','#111','#ffd23f'].map(c=>`<button class="sw${c===INK.col?' on':''}" data-c="${c}" style="background:${c}" title="Màu"></button>`).join('')}<i></i>
  <button data-t="pen"${B==='pen'?' class="on"':''}>✏️ Bút</button><button data-t="hl"${B==='hl'?' class="on"':''} title="Bút dạ quang tô chữ">🖍️ Tô</button><button data-t="er"${B==='er'?' class="on"':''}>🧽 Tẩy</button><i></i>
  <button data-s="3"${S===3?' class="on"':''} title="Nét nhỏ">•</button><button data-s="6"${S===6?' class="on"':''} title="Nét vừa">●</button><button data-s="12"${S===12?' class="on"':''} title="Nét to">⬤</button><i></i>
  <button data-x="undo" title="Hoàn tác">↶</button><button data-x="clear" title="Xoá hết nét vẽ (Hoàn tác được)">🗑 Xoá hết</button><button data-x="hide"></button><button data-x="white" title="Bảng trắng che bài để giảng riêng"></button><button data-x="notes" title="Ô gõ ghi chú chữ">📝 Chữ</button>
  <button data-x="flip" title="Chuyển thanh công cụ lên trên / xuống dưới">⇅</button><button data-x="close" class="cl" title="Cất thanh công cụ, nét vẫn giữ trên bài">✕ Cất bút</button></div></div>`).firstElementChild;
  INK.w=w;const saved=LS.get(NOTE_K,{});
  const ta=document.createElement('textarea');ta.className='pu pu-notes';ta.placeholder='Gõ ghi chú giảng bài ở đây…';ta.value=saved.notes||'';ta.style.display=ta.value?'block':'none';w.parentNode.appendChild(ta);INK.ta=ta;ta.oninput=inkSave;
  const on=(sel,b)=>w.querySelectorAll(sel).forEach(z=>z.classList.toggle('on',z===b));
  w.querySelector('.pu-bbar').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.c){INK.col=b.dataset.c;on('[data-c]',b);if(INK.tool==='er'){INK.tool='pen';on('[data-t]',w.querySelector('[data-t="pen"]'))}INK.draw=true;INK.hide=false}
    else if(b.dataset.t){INK.tool=b.dataset.t;on('[data-t]',b);INK.draw=true;INK.hide=false}
    else if(b.dataset.s){INK.size=+b.dataset.s;on('[data-s]',b);INK.draw=true}
    else{const k=b.dataset.x;
      if(k==='mode'){if(INK.white)INK.white=false;else INK.draw=!INK.draw}
      else if(k==='undo'){if(INK.hist.length){INK.strokes=INK.hist.pop();inkSave()}}
      else if(k==='clear'){if(INK.strokes.length){INK.hist.push(INK.strokes.slice());INK.strokes=[];inkSave();toast('Đã xoá hết nét vẽ · lỡ tay thì bấm ↶ Hoàn tác')}}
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

/* ---------- tone màu chung của web: Marshmallow/Ribbon/Garland/Sugar Cookie/Hot Cacao ----------
   Tự đổi màu bài lúc chạy (bài mới sau này cũng theo). Bài không muốn đổi: <html data-notone>. */
function toneOn(){return !document.documentElement.hasAttribute('data-notone')}
function retone(){
  const hex=n=>'#'+n.map(x=>x.toString(16).padStart(2,'0')).join('');
  const OUT=new Set(['#3a1806','#f7e3de','#ecc4bd','#650300','#8f0500','#fffbe9','#ffecc5','#f0d6ad','#c8913a','#562400','#9c5a1f','#fff4dc','#044529','#e4efe7','#c8ddcf','#02301c']);
  const map=(r,g,b)=>{if(OUT.has(hex([r,g,b])))return null;r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
    if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}
    if(s<.15){return l<.25?'#3a1806':null}
    if(h<14||h>=330){if(l>=.9)return'#f7e3de';if(l>=.78)return'#ecc4bd';return l<.33?'#650300':'#8f0500'}
    if(h<60){if(l>=.95)return'#fffbe9';if(l>=.86)return'#ffecc5';if(l>=.74)return'#f0d6ad';if(h>=38&&l>.45)return'#c8913a';return l<.42?'#562400':'#9c5a1f'}
    if(h<100){if(l>=.55)return l>=.9?'#fff4dc':'#ffecc5';return'#044529'}
    if(h<200){if(l>=.9)return'#e4efe7';if(l>=.78)return'#c8ddcf';return l<.28?'#02301c':'#044529'}
    return null};
  const HEX=/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g,RGB=/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*[\d.]+\s*)?\)/g;
  const fix=v=>v.replace(HEX,m=>{let t=m.slice(1);if(t.length<5)t=[...t.slice(0,3)].map(c=>c+c).join('')+(t[3]?t[3]+t[3]:'');const n=map(parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16));return n?n+(t.slice(6,8)):m})
    .replace(RGB,(m,a,b,c,al)=>{const n=map(+a,+b,+c);if(!n)return m;const R=parseInt(n.slice(1,3),16),G=parseInt(n.slice(3,5),16),B=parseInt(n.slice(5,7),16);return al?`rgba(${R},${G},${B}${al})`:`rgb(${R},${G},${B})`});
  const doStyle=st=>{const t=st.cssText;if(!t||!/#|rgb/.test(t))return;const n=fix(t);if(n!==t)st.cssText=n};
  const doRules=rs=>{for(const r of rs){if(r.style)doStyle(r.style);if(r.cssRules)doRules(r.cssRules)}};
  const done=new WeakSet();
  const sheets=()=>{for(const sh of document.styleSheets){if(done.has(sh))continue;try{doRules(sh.cssRules);done.add(sh)}catch(e){done.add(sh)}}};
  const skip=e=>e.closest&&e.closest('.pu-bbar');/* ô màu bút ghi chú giữ đúng màu */
  const inl=root=>{(root.querySelectorAll?root.querySelectorAll('[style]'):[]).forEach(e=>{if(!skip(e))doStyle(e.style)});if(root.style&&!skip(root))doStyle(root.style)};
  sheets();inl(document.documentElement);
  let busy=false;new MutationObserver(ms=>{if(busy)return;busy=true;try{sheets();for(const m of ms){if(m.type==='attributes'){if(m.target.style&&!skip(m.target))doStyle(m.target.style)}else m.addedNodes.forEach(n=>{if(n.nodeType===1)inl(n)})}}finally{busy=false}})
    .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
}

/* ---------- ÔNG GIÀ NOEL NÉM TUYẾT khi trả lời sai ----------
   Tự chạy khi bài gọi PU.sfx('no'), hoặc khi một ô vừa bấm bị đánh dấu sai (class wrong/incorrect/bad/sai…).
   Tắt/bật ở nút tên góc dưới trái. Đầu ông già Noel: Twemoji (CC-BY 4.0), thân vẽ bằng SVG. */
const SANTA_HEAD=`<path fill="#FFDC5D" d="M5 21c0 2.209-1.119 4-2.5 4S0 23.209 0 21s1.119-4 2.5-4S5 18.791 5 21z"/><path fill="#FFDC5D" d="M3 18.562C3 10.037 8.373 3.125 15 3.125s12 6.912 12 15.438C27 27.088 21.627 34 15 34S3 27.088 3 18.562z"/><path fill="#DD2E44" d="M20 0c-.249 0-.478.007-.713.012C19.19.01 19.097 0 19 0 9 0 2 4.582 2 9s6.373 4 13 4c4.442 0 7.648 0 9.966-.086L25 13l6 15h2s.343-3.055 1-7c1-6 .533-21-14-21z"/><path fill="#FFDC5D" d="M30 21c0 2.209-1.119 4-2.5 4S25 23.209 25 21s1.119-4 2.5-4 2.5 1.791 2.5 4z"/><path fill="#662113" d="M10 21c-.552 0-1-.447-1-1v-2c0-.552.448-1 1-1s1 .448 1 1v2c0 .553-.448 1-1 1zm10 0c-.553 0-1-.447-1-1v-2c0-.552.447-1 1-1s1 .448 1 1v2c0 .553-.447 1-1 1z"/><path fill="#B7755E" d="M16 26h-2c-.552 0-1-.447-1-1s.448-1 1-1h2c.552 0 1 .447 1 1s-.448 1-1 1z"/><path fill="#E6E7E8" d="M27 25c0-2-2.293-.707-3 0-1 1-3 3-5 2-2.828-1.414-4-1-4-1s-1.171-.414-4 1c-2 1-4-1-5-2-.707-.707-3-2-3 0s1 2 1 2c-1 2 1 3 1 3 0 3 3 3 3 3 0 3 4 2 4 2 1 1 3 1 3 1s2 0 3-1c0 0 4 1 4-2 0 0 3 0 3-3 0 0 2-1 1-3 0 0 1 0 1-2z"/><path fill="#FFDC5D" d="M15 28c7 0 4 2 0 2s-7-2 0-2z"/><ellipse fill="#D1D3D4" cx="3" cy="14" rx="2" ry="4"/><ellipse fill="#D1D3D4" cx="26" cy="14" rx="2" ry="4"/><circle fill="#F1F2F2" cx="32" cy="29" r="4"/><path fill="#F1F2F2" d="M29 12c0 1.104-.896 2-2 2H2c-1.104 0-2-.896-2-2v-1c0-1.104.896-2 2-2h25c1.104 0 2 .896 2 2v1z"/>`;
const SANTA_SVG=`<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="60" cy="164" rx="40" ry="5" fill="rgba(58,24,6,.18)"/>
 <rect x="38" y="138" width="17" height="24" rx="5" fill="#3a1806"/><rect x="65" y="138" width="17" height="24" rx="5" fill="#3a1806"/>
 <path d="M30 140 Q26 92 44 76 L76 76 Q94 92 90 140 Z" fill="#8f0500"/>
 <rect x="56" y="78" width="8" height="62" fill="#fffbe9"/>
 <rect x="30" y="118" width="60" height="9" fill="#3a1806"/><rect x="53" y="116" width="14" height="13" rx="2" fill="none" stroke="#c8913a" stroke-width="3"/>
 <path d="M28 136 Q60 146 92 136 L92 143 Q60 153 28 143 Z" fill="#fffbe9"/>
 <g><path d="M42 82 Q26 96 24 116" stroke="#8f0500" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="24" cy="118" r="7" fill="#fffbe9"/><circle cx="24" cy="121" r="5.5" fill="#3a1806"/></g>
 <g class="pu-sa-arm" style="transform-origin:78px 82px"><path d="M78 82 Q98 72 104 52" stroke="#8f0500" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="105" cy="49" r="6" fill="#fffbe9"/><circle cx="106" cy="44" r="5.5" fill="#3a1806"/><circle class="pu-sa-ball" cx="107" cy="36" r="8" fill="#fff" stroke="#c8ddcf" stroke-width="1.5"/></g>
 <svg x="18" y="2" width="84" height="84" viewBox="0 0 36 36">${SANTA_HEAD}</svg>
</svg>`;
const SPLAT=`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="puSg" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fff"/><stop offset=".75" stop-color="#f4f8f6"/><stop offset="1" stop-color="#dfe9e4"/></radialGradient></defs>
 <path fill="url(#puSg)" stroke="rgba(4,69,41,.18)" stroke-width="2" d="M100 22c12 0 14 18 26 20s22-12 30-2-6 22 2 32 24 4 24 18-18 14-20 26 12 22 2 30-22-4-30 4-4 28-18 30-16-16-28-16-18 18-30 10 2-24-8-32-28 2-30-12 16-16 14-28-18-14-10-26 24-2 30-12-8-26 4-32 18 8 28 2 6-28 14-28z"/>
 <circle cx="40" cy="40" r="9" fill="#fff"/><circle cx="168" cy="52" r="7" fill="#fff"/><circle cx="30" cy="150" r="8" fill="#fff"/><circle cx="170" cy="160" r="10" fill="#fff"/><circle cx="100" cy="186" r="6" fill="#fff"/></svg>`;
const santaOn=()=>!('nosanta' in document.documentElement.dataset)&&LS.get('pu-santa',true);
let santaBusy=false,lastTap=0;
addEventListener('pointerdown',()=>{lastTap=Date.now()},true);
function whoosh(t){const c=ac();if(!c)return;const n=Math.floor(c.sampleRate*.45),b=c.createBuffer(1,n,c.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(400,c.currentTime+t);f.frequency.exponentialRampToValueAtTime(2500,c.currentTime+t+.4);g.gain.value=.25;s.connect(f);f.connect(g);g.connect(c.destination);s.start(c.currentTime+t)}
function splatS(t){const c=ac();if(!c)return;const n=Math.floor(c.sampleRate*.25),b=c.createBuffer(1,n,c.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=1400;g.gain.value=.5;s.connect(f);f.connect(g);g.connect(c.destination);s.start(c.currentTime+t);tone(140,t,.18,.12,'sine')}
function santa(){if(santaBusy||!santaOn())return;santaBusy=true;
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W=innerWidth,H=innerHeight,sz=Math.min(190,Math.max(120,W*.16));
  const box=document.createElement('div');box.className='pu pu-santa';box.style.width=sz+'px';box.innerHTML=SANTA_SVG+'<div class="pu-sa-say">Hô hô hô! Sai rồi nha 😆</div>';document.body.appendChild(box);
  const arm=box.querySelector('.pu-sa-arm'),ball=box.querySelector('.pu-sa-ball');
  box.animate([{transform:'translateY(110%)'},{transform:'translateY(0)'}],{duration:rm?1:320,easing:'cubic-bezier(.3,1.4,.6,1)',fill:'forwards'});
  arm.animate([{transform:'rotate(0)'},{transform:'rotate(35deg)',offset:.55},{transform:'rotate(-70deg)'}],{duration:rm?1:520,delay:320,easing:'ease-in',fill:'forwards'});
  setTimeout(()=>{ball.style.opacity=0;const r=box.getBoundingClientRect(),sx=r.left+r.width*.85,sy=r.top+r.height*.2;
    const n=W<600?2:3;whoosh(0);
    for(let i=0;i<n;i++){const tx=W*(.22+Math.random()*.56),ty=H*(.18+Math.random()*.5),d=420+i*110,big=Math.min(W,H)*(.3+Math.random()*.14);
      const sb=document.createElement('div');sb.className='pu pu-sb';document.body.appendChild(sb);
      const peak=Math.min(sy,ty)-H*.22;
      sb.animate([{transform:`translate(${sx}px,${sy}px) scale(.6)`},{transform:`translate(${(sx+tx)/2}px,${peak}px) scale(1.3)`,offset:.5},{transform:`translate(${tx}px,${ty}px) scale(1.8)`}],{duration:rm?1:d,delay:i*120,easing:'linear',fill:'forwards'});
      setTimeout(()=>{sb.remove();splatS(0);const sp=document.createElement('div');sp.className='pu pu-splat';sp.style.cssText=`left:${tx-big/2}px;top:${ty-big/2}px;width:${big}px;height:${big}px;transform:rotate(${Math.random()*360}deg)`;sp.innerHTML=SPLAT;document.body.appendChild(sp);
        sp.animate([{transform:sp.style.transform+' scale(.2)',opacity:.4},{transform:sp.style.transform+' scale(1.08)',opacity:1,offset:.25},{transform:sp.style.transform+' scale(1)',opacity:1}],{duration:260,fill:'forwards'});
        setTimeout(()=>{sp.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 40px'}],{duration:700,fill:'forwards'}).onfinish=()=>sp.remove()},1500)},(rm?1:d)+i*120)}
    box.querySelector('.pu-sa-say').classList.add('on');
  },rm?10:760);
  setTimeout(()=>{box.animate([{transform:'translateY(0)'},{transform:'translateY(115%)'}],{duration:rm?1:380,easing:'ease-in',fill:'forwards'}).onfinish=()=>{box.remove();santaBusy=false}},2500)}
P.santa=santa;
/* bài tự có âm thanh riêng: ô vừa bấm bị gắn class "sai" → cũng ném tuyết */
const WRONG=/(^|[\s_-])(wrong|incorrect|bad|sai)($|[\s_-])/i;
new MutationObserver(ms=>{if(Date.now()-lastTap>900)return;for(const m of ms){const el=m.target,o=m.oldValue||'',c=typeof el.className==='string'?el.className:'';
  if(!el.closest||el.closest('.pu'))continue;const added=c.split(/\s+/).filter(k=>k&&!o.split(/\s+/).includes(k));if(added.some(k=>WRONG.test(k))){santa();return}}})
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
  const m=lessonMeta();if(!YLE_G.includes(+m.g)||m.g===''||m.g==null)return done();
  if(LS.get('pu-yle-ok',false))return done();
  const nm={0:'Starters',1:'Movers',2:'Flyers'}[+m.g];
  const box=el(`<div class="pu-ov"><div class="pu-card" style="text-align:center"><div style="font-size:54px;line-height:1">🔒</div><p class="pu-x">Mục ${nm}</p><h2>${esc(m.ten||document.title)}</h2>
   <p>Bài này cần mật khẩu của cô mới mở được.</p><input class="pu-in" id="puYP" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="Mật khẩu 6 số" style="text-align:center;letter-spacing:.3em">
   <div class="pu-row" style="justify-content:center"><button class="pu-btn main" id="puYGo">Mở bài →</button><a class="pu-btn" href="${ROOT}">← Trang chủ</a></div><p id="puYM" style="min-height:22px;font-weight:800;color:#8f0500"></p></div></div>`);
  document.body.appendChild(box);const inp=box.querySelector('#puYP'),msg=box.querySelector('#puYM');setTimeout(()=>inp.focus(),50);
  const go=async()=>{const v=inp.value.trim();if(!v){msg.textContent='Nhập mật khẩu nha!';return}msg.textContent='Đang kiểm tra…';
    const ok=await ylePinOk(v);
    if(!ok){msg.textContent='Sai mật khẩu rồi.';try{SFX.no&&SFX.no()}catch(e){}inp.select();return}
    LS.set('pu-yle-ok',true);box.remove();done()};
  box.querySelector('#puYGo').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
})}
async function boot(){
  if(!window.PU_CONFIG)await loadScript(ROOT+'config.js');
  if(!window.PU_LESSONS)await loadScript(ROOT+'lessons.js');
  mount();noelDeco();if(toneOn())try{retone()}catch(e){}
  await yleLock();
  await gate();
  post(row('Vào bài'));
  try{nameSwap()}catch(e){}
  TK='pu-thidua-'+LID+(P.cls?'-'+P.cls:'');
  try{document.dispatchEvent(new CustomEvent('pu:ready',{detail:{mode:P.mode,name:P.name,roster:P.roster.slice(),cls:P.cls}}))}catch(e){}
  for(const s of LOAD)await loadScript(new URL(s,location.href).href);
  dock();freshFiles();try{boardFab()}catch(e){}try{inkBoot()}catch(e){}
  if(!window.PU_GAMEMUSIC){await loadMusic();if(window.PUM){PUM.onChange(muSync);muSync();PUM.start()}} /* thế giới game có nhạc riêng (sw-bgm.js) */
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
