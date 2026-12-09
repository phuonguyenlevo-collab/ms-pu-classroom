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
function musicP(){if(!window.PUM)return;const p=openPanel(`<h3>🎶 Nhạc nền</h3>${PUM.panelHTML()}`);PUM.bindPanel(p)}
const SFX={
 tap(){bell(1568,0,.3,.1)},
 pick(){[784,988,1175,1568].forEach((f,i)=>bell(f,i*.08,.5,.13));jingle(0,.5)},
 ok(){[1047,1319,1568,2093].forEach((f,i)=>bell(f,i*.07,.55,.13));jingle(0,.35)},
 win(){[[659,0],[659,.14],[659,.28],[659,.5],[659,.64],[659,.78],[659,1],[784,1.14],[523,1.28],[587,1.42],[659,1.56]].forEach(([f,t])=>bell(f,t,.45,.15));jingle(0,1.8)},
 no(){bell(523,0,.35,.12);bell(415,.16,.5,.12);tone(196,.05,.4,.08,'triangle')},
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
const P=window.PU={music:v=>window.PUM&&(v===undefined?PUM.toggle():PUM.set(!!v)),name:'',mode:'solo',roster:[],start:Date.now(),sfx:k=>{try{SFX[k]&&SFX[k]()}catch(e){}},
  report(score){return post(row('Nộp bài',score))},call:n=>n||(P.mode==='group'?'cả lớp':P.name)||DEFNAME(),
  saveRoster(r){P.roster.splice(0,P.roster.length,...r);LS.set('pu-roster',P.roster.slice());try{sessionStorage.setItem('pu-session',JSON.stringify({name:P.name,mode:P.mode,roster:P.roster.slice()}))}catch(e){}}};

/* ---------- giao diện ---------- */
const CSS=`
.pu,.pu *{box-sizing:border-box;font-family:"Be Vietnam Pro",system-ui,sans-serif}
.pu-ov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(15,61,42,.55);backdrop-filter:blur(4px)}
.pu-card{width:min(520px,100%);max-height:92vh;overflow:auto;background:#fff;color:#111;border:3px solid #111;border-radius:22px;box-shadow:8px 8px 0 #111;padding:22px}
.pu-card h2{margin:0;font:900 italic clamp(26px,4vw,34px)/1.1 "Be Vietnam Pro";letter-spacing:-.02em}
.pu-card .pu-x{font:700 22px/1 "Mountains of Christmas",cursive;color:#e63946;margin:0 0 6px}
.pu-card p{margin:8px 0;color:#4d5a4f;font-size:15px}
.pu-in{width:100%;min-height:54px;border:3px solid #111;border-radius:14px;padding:8px 16px;font-size:20px;font-weight:800;margin:12px 0}
.pu-ta{width:100%;min-height:180px;border:3px solid #111;border-radius:14px;padding:10px 14px;font-size:16px;font-weight:600;line-height:1.5}
.pu-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:8px 18px;border:3px solid #111;border-radius:14px;background:#fff;color:#111;font-weight:900;font-size:15px;cursor:pointer;box-shadow:3px 3px 0 #111}
.pu-btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #111}
.pu-btn.main{background:#0f3d2a;color:#fff}.pu-btn.lime{background:#c9f56b}.pu-btn.red{background:#e63946;color:#fff}
.pu-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}
.pu-two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
.pu-pick{display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px 10px;border:3px solid #111;border-radius:18px;background:#fff;cursor:pointer;box-shadow:4px 4px 0 #111;text-align:center;width:100%}
.pu-pick:hover{background:#e9fbc0;transform:translate(-2px,-2px);box-shadow:6px 6px 0 #111}
.pu-pick b{font:900 italic 21px/1.15 "Be Vietnam Pro"}.pu-pick small{font-size:13px;color:#4d5a4f;font-weight:600}
.pu-ic{font-size:40px;line-height:1}
.pu-cont{flex-direction:row;justify-content:space-between;background:#c9f56b;padding:12px 16px;margin-top:6px}.pu-cont b{font-size:17px}
.pu-cnt{font-weight:800;color:#4d5a4f;font-size:14px}
@media(max-width:480px){.pu-two{grid-template-columns:1fr}}
.pu-link{background:none;border:0;color:#0f3d2a;font-weight:800;text-decoration:underline;cursor:pointer;font-size:14px;padding:6px 0}
.pu-dock{position:fixed;left:12px;bottom:12px;z-index:2147482000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100vw - 24px)}
.pu-dock button{min-height:42px;padding:6px 12px;border:2.5px solid #111;border-radius:999px;background:#fff;color:#111;font-weight:800;font-size:13.5px;cursor:pointer;box-shadow:2px 2px 0 #111}
.pu-dock .pu-me{background:#c9f56b}.pu-dock .pu-fl{background:#fff1c2}.pu-dock .pu-mu[aria-pressed="true"]{background:#fff3c4}.pu-dock .pu-tg{background:#0f3d2a;color:#fff}
.pu-dock.min button:not(.pu-tg){display:none}
.pu-panel{position:fixed;left:12px;bottom:66px;z-index:2147482500;width:min(380px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:#fff;color:#111;border:3px solid #111;border-radius:18px;box-shadow:6px 6px 0 #111;padding:16px}
.pu-panel h3{margin:0 0 8px;font:900 italic 20px/1.1 "Be Vietnam Pro"}
.pu-clock{position:fixed;top:12px;right:12px;z-index:2147482000;border:3px solid #111;border-radius:16px;background:#0f3d2a;color:#c9f56b;padding:6px 16px;font:900 italic 34px/1 "Be Vietnam Pro";box-shadow:4px 4px 0 #111;cursor:pointer}
.pu-clock.warn{background:#e63946;color:#fff;animation:pu-bl 1s infinite}
@keyframes pu-bl{50%{transform:scale(1.06)}}
.pu-big{font:900 italic clamp(36px,8vw,72px)/1.05 "Be Vietnam Pro";text-align:center;margin:14px 0;color:#e63946;word-break:break-word}
.pu-names{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.pu-names span{border:2px solid #111;border-radius:999px;padding:2px 10px;font-weight:700;font-size:13px;cursor:pointer}
.pu-names span.done{background:#e9fbc0}.pu-names span.off{opacity:.35;text-decoration:line-through}
.pu-panel.wide{width:min(560px,calc(100vw - 24px));max-height:78vh}
.pu-lb{display:grid;gap:6px;margin:6px 0}
.pu-li{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(40px,1fr) 38px 40px 38px auto;align-items:center;gap:6px;padding:4px 6px;border:2px solid #111;border-radius:12px;background:#fff}
.pu-li.cur{background:#fff3c4;outline:3px solid #e63946}.pu-li.off{opacity:.4}
.pu-nm{border:0;background:none;text-align:left;font-weight:800;font-size:15px;cursor:pointer;padding:6px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pu-bar{height:10px;border-radius:99px;background:#eef3e6;overflow:hidden}.pu-bar i{display:block;height:100%;background:#1f9a5a;border-radius:99px}
.pu-pm{width:38px;height:38px;border:2.5px solid #111;border-radius:10px;background:#ffd6d9;font:900 20px/1 "Be Vietnam Pro";cursor:pointer}.pu-pm.plus{background:#c9f56b}
.pu-pt{text-align:center;font:900 italic 20px/1 "Be Vietnam Pro"}
.pu-off{border:0;background:none;color:#4d5a4f;font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline}
.pu-dock .pu-hot{background:#e63946;color:#fff}
.pu-call{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483050;background:#fff;border:4px solid #111;border-radius:26px;box-shadow:10px 10px 0 #111;padding:20px 40px;text-align:center;cursor:pointer}
.pu-call small{display:block;font:700 22px/1 "Mountains of Christmas",cursive;color:#1f9a5a}
.pu-call b{display:block;font:900 italic clamp(44px,8vw,96px)/1.05 "Be Vietnam Pro";color:#e63946}
.pu-call.pop{animation:pu-pop .35s ease-out}@keyframes pu-pop{from{transform:translate(-50%,-50%) scale(.6)}}
@media(max-width:480px){.pu-li{grid-template-columns:minmax(0,1fr) 34px 34px 34px;}.pu-bar,.pu-off{display:none}}
.pu-lights{position:fixed;top:0;left:0;right:0;height:18px;z-index:2147481000;pointer-events:none;background:radial-gradient(ellipse 60% 14px at 50% -6px,transparent 70%,#1E7F4F 72%,#1E7F4F 82%,transparent 84%) 0 0/46px 18px}
.pu-lights i{position:absolute;inset:0;background:radial-gradient(circle at 23px 12px,#D7263D 0 4px,transparent 5px) 0 0/138px 18px,radial-gradient(circle at 69px 12px,#F2B33D 0 4px,transparent 5px) 0 0/138px 18px,radial-gradient(circle at 115px 12px,#2F6FB0 0 4px,transparent 5px) 0 0/138px 18px;animation:pu-tw 1.6s ease-in-out infinite}
.pu-lights i+i{background:radial-gradient(circle at 23px 12px,#1E9E5A 0 4px,transparent 5px) 69px 0/138px 18px,radial-gradient(circle at 69px 12px,#fff 0 4px,transparent 5px) 69px 0/138px 18px;animation-delay:-.8s}
@keyframes pu-tw{50%{opacity:.25}}
.pu-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147480500}
@media (prefers-reduced-motion:reduce){.pu-lights i{animation:none}}
.pu-board{position:fixed;inset:0;z-index:2147482800;display:flex;flex-direction:column}
.pu-board.white{background:#fff}
.pu-bbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;background:#0f3d2a;border-bottom:3px solid #111}
.pu-bbar button{min-height:40px;min-width:40px;padding:4px 12px;border:2.5px solid #111;border-radius:12px;background:#fff;font-weight:800;cursor:pointer}
.pu-bbar button.on{outline:3px solid #c9f56b;outline-offset:1px}
.pu-bbar .sw{width:40px;padding:0}
.pu-cv{flex:1;touch-action:none;cursor:crosshair}
.pu-notes{position:absolute;right:12px;top:70px;width:min(360px,40vw);height:calc(100% - 90px);border:3px solid #111;border-radius:16px;background:#fffbe8;padding:12px;font:600 20px/1.5 "Be Vietnam Pro";resize:none;box-shadow:5px 5px 0 #111}
.pu-toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483100;background:#111;color:#c9f56b;border-radius:999px;padding:10px 20px;font-weight:900;box-shadow:0 6px 20px rgba(0,0,0,.25)}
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
  const fin=(name,mode,roster)=>{P.name=name;P.mode=mode;P.roster=roster;window.PU_STUDENT=name;window.PU_MODE=mode;window.PU_ROSTER=roster;SS.set('pu-session',{name,mode,roster});box.remove();SFX.pick();done()};
  const box=el(`<div class="pu-ov"><div class="pu-card">
   <p class="pu-x">Merry Christmas!</p><h2>${esc(m.ten||document.title)}</h2>
   <div id="puS1"><p>Hôm nay cô dạy lớp nào?</p>
    ${sess?`<button class="pu-pick pu-cont" data-k="cont"><b>Tiếp tục như bài trước</b><small>${sess.mode==='group'?'Lớp đông · '+sess.roster.length+' học sinh':'Lớp 1 học sinh · '+esc(sess.name)}</small></button>`:''}
    <div class="pu-two"><button class="pu-pick" data-k="group"><span class="pu-ic">👨‍👩‍👧‍👦</span><b>Lớp đông</b><small>Cô nhập tên HS hôm nay · random · thi đua</small></button>
    <button class="pu-pick" data-k="solo"><span class="pu-ic">⭐</span><b>Lớp 1 học sinh</b><small>Nhập tên em đó · nộp bài cho cô</small></button></div></div>
   <div id="puS2" style="display:none"><p>Tên của em là gì?</p>
    <input class="pu-in" id="puName" maxlength="40" placeholder="Tên học sinh…" value="${esc(last)}" autocomplete="off">
    <div class="pu-row"><button class="pu-btn main" id="puGo">Vào làm bài →</button><button class="pu-link" data-k="back">← Quay lại</button></div>
    <button class="pu-link" id="puAnon">Không nhập tên (gọi là ${esc(DEFNAME())})</button></div>
   <div id="puS3" style="display:none"><p>Danh sách học sinh hôm nay: mỗi dòng một tên, thêm bớt thoải mái.</p>
    <textarea class="pu-ta" id="puRoster" placeholder="Nguyễn Văn An&#10;Trần Bảo Ngọc&#10;…"></textarea>
    <div class="pu-row"><button class="pu-btn lime" id="puGroupGo">Bắt đầu cả lớp →</button><button class="pu-link" data-k="back">← Quay lại</button><span id="puCnt" class="pu-cnt"></span></div></div>
  </div></div>`);
  const $b=s=>box.querySelector(s),show=n=>['puS1','puS2','puS3'].forEach((id,i)=>$b('#'+id).style.display=i===n?'block':'none');
  const inp=$b('#puName'),ta=$b('#puRoster');
  const cnt=()=>{$b('#puCnt').textContent=ta.value.split('\n').filter(x=>x.trim()).length+' học sinh'};ta.oninput=cnt;
  box.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(!k)return;SFX.tap();const v=k.dataset.k;
    if(v==='cont')fin(sess.name,sess.mode,sess.roster);
    else if(v==='solo'){show(1);setTimeout(()=>inp.focus(),30)}
    else if(v==='group'){show(2);ta.value=LS.get(rosterKey(),[]).join('\n');cnt();setTimeout(()=>ta.focus(),30)}
    else if(v==='back')show(0)});
  $b('#puGo').onclick=()=>{const n=inp.value.trim().replace(/\s+/g,' ');if(!n){inp.focus();inp.style.borderColor='#e63946';return}LS.set('pu-name',n);fin(n,'solo',[n])};
  inp.onkeydown=e=>{if(e.key==='Enter')$b('#puGo').click()};
  $b('#puAnon').onclick=()=>fin(DEFNAME(),'solo',[DEFNAME()]);
  $b('#puGroupGo').onclick=()=>{const r=[...new Set(ta.value.split('\n').map(s=>s.trim().replace(/\s+/g,' ')).filter(Boolean))];if(!r.length){ta.focus();return}LS.set(rosterKey(),r);fin('Lớp đông','group',r)};
})}

/* ---------- thanh công cụ ---------- */
let panel=null;const closePanel=()=>{if(panel){(panel.parentNode||panel).remove();panel=null}};
function openPanel(h){closePanel();panel=el(`<div class="pu-panel">${h}</div>`).firstElementChild;return panel}
function dock(){
  const b=[`<button class="pu-tg" data-a="min" title="Thu gọn">≡</button>`,`<button class="pu-me" data-a="me">${esc(P.mode==='group'?'Lớp đông · '+P.roster.length+' HS':P.name)}</button>`];
  if(TOOLS.includes('timer'))b.push('<button data-a="timer">Đồng hồ</button>');
  if(TOOLS.includes('random')&&P.mode==='group')b.push('<button data-a="random" class="pu-hot">Thi đua · Random</button>');
  if(TOOLS.includes('board'))b.push('<button data-a="board">Bảng ghi chú</button>');
  b.push(`<button data-a="music" class="pu-mu" title="Nhạc nền: bật/tắt, YouTube, âm lượng">${muLabel()}</button>`);
  if(lessonFiles().length)b.push(`<button data-a="files" class="pu-fl">📥 Tài liệu (${lessonFiles().length})</button>`);
  b.push('<button data-a="submit">Nộp bài</button>',`<button data-a="home">Trang chủ</button>`);
  const d=el(`<div class="pu-dock">${b.join('')}</div>`).firstElementChild;
  d.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;SFX.tap();const k=a.dataset.a;
    if(k==='min'){d.classList.toggle('min');closePanel()}
    else if(k==='music')musicP()
    else if(k==='files')filesP()
    else if(k==='me')meP();else if(k==='timer')timerP();else if(k==='random')classP();else if(k==='board')board();else if(k==='submit')submit();
    else if(k==='home')location.href=ROOT+'index.html'});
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
function meP(){const p=openPanel(`<h3>${P.mode==='group'?'Cả lớp đang làm':'Xin chào '+esc(P.name)+'!'}</h3><p>Bài: ${esc(lessonMeta().ten||'')}</p><div class="pu-row"><button class="pu-btn" data-x="change">Đổi tên / chế độ</button><button class="pu-btn" data-x="snow">${P.snowOn&&P.snowOn()?'Tắt tuyết':'Bật tuyết'}</button><button class="pu-btn" data-x="close">Đóng</button></div>`);
  p.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;if(x.dataset.x==='change'){try{sessionStorage.removeItem('pu-session')}catch(e){}location.reload()}else if(x.dataset.x==='snow'){P.snow();meP()}else closePanel()}}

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
const TK='pu-thidua-'+LID;
const TD=()=>{const d=LS.get(TK,null);const st=d&&d.day===new Date().toDateString()?d:{day:new Date().toDateString(),pts:{},done:[],off:[],cur:''};P.roster.forEach(n=>{if(st.pts[n]==null)st.pts[n]=0});return st};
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

/* bảng ghi chú giảng bài */
function board(){closePanel();const BK='pu-board-'+LID;const saved=LS.get(BK,{img:null,notes:'',white:false});
 const w=el(`<div class="pu-board${saved.white?' white':''}"><div class="pu-bbar">
  ${['#e63946','#1f6fd0','#1f9a5a','#111','#ffd23f'].map((c,i)=>`<button class="sw${i===0?' on':''}" data-c="${c}" style="background:${c}" title="Màu"></button>`).join('')}
  <button data-t="pen" class="on">Bút</button><button data-t="hl">Dạ quang</button><button data-t="er">Tẩy</button>
  <button data-s="3">Nhỏ</button><button data-s="6" class="on">Vừa</button><button data-s="12">To</button>
  <button data-x="undo">Hoàn tác</button><button data-x="clear">Xoá hết</button><button data-x="white">${saved.white?'Nền trong suốt':'Nền trắng'}</button><button data-x="notes">Ghi chú chữ</button>
  <span style="flex:1"></span><button data-x="close" style="background:#c9f56b">Đóng bảng</button></div><canvas class="pu-cv"></canvas>
  <textarea class="pu-notes" placeholder="Gõ ghi chú giảng bài ở đây…" style="display:${saved.notes?'block':'none'}"></textarea></div>`).firstElementChild;
 const cv=w.querySelector('canvas'),cx=cv.getContext('2d'),ta=w.querySelector('textarea');ta.value=saved.notes||'';
 let col='#e63946',tool='pen',size=6,hist=[],drawing=false,last=null;
 const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);const img=cv.width?cv.toDataURL():saved.img;cv.width=r.width*d;cv.height=r.height*d;cx.setTransform(d,0,0,d,0,0);if(img){const i=new Image();i.onload=()=>cx.drawImage(i,0,0,r.width,r.height);i.src=img}};
 setTimeout(fit,0);
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{drawing=true;cv.setPointerCapture(e.pointerId);hist.push(cv.toDataURL());if(hist.length>30)hist.shift();last=pos(e)};
 cv.onpointermove=e=>{if(!drawing)return;const p=pos(e);cx.lineCap='round';cx.lineJoin='round';
   cx.globalCompositeOperation=tool==='er'?'destination-out':'source-over';cx.globalAlpha=tool==='hl'?.35:1;cx.strokeStyle=col;cx.lineWidth=tool==='hl'?size*3:tool==='er'?size*4:size;
   cx.beginPath();cx.moveTo(last[0],last[1]);cx.lineTo(p[0],p[1]);cx.stroke();last=p};
 cv.onpointerup=()=>{drawing=false};
 const save=()=>LS.set(BK,{img:cv.toDataURL(),notes:ta.value,white:w.classList.contains('white')});
 ta.oninput=save;
 w.querySelector('.pu-bbar').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.c){col=b.dataset.c;w.querySelectorAll('[data-c]').forEach(z=>z.classList.toggle('on',z===b));if(tool==='er'){tool='pen';w.querySelectorAll('[data-t]').forEach(z=>z.classList.toggle('on',z.dataset.t==='pen'))}}
  else if(b.dataset.t){tool=b.dataset.t;w.querySelectorAll('[data-t]').forEach(z=>z.classList.toggle('on',z===b))}
  else if(b.dataset.s){size=+b.dataset.s;w.querySelectorAll('[data-s]').forEach(z=>z.classList.toggle('on',z===b))}
  else{const k=b.dataset.x;
   if(k==='undo'&&hist.length){const i=new Image();i.onload=()=>{cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(i,0,0);cx.restore()};i.src=hist.pop()}
   else if(k==='clear'){hist.push(cv.toDataURL());cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore()}
   else if(k==='white'){w.classList.toggle('white');b.textContent=w.classList.contains('white')?'Nền trong suốt':'Nền trắng'}
   else if(k==='notes'){ta.style.display=ta.style.display==='none'?'block':'none';if(ta.style.display==='block')ta.focus()}
   else if(k==='close'){save();w.parentNode.remove();return}
   save()}};
}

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

/* ---------- khởi động ---------- */

/* ---------- XEM THỬ tone mới (Marshmallow/Ribbon/Garland/Sugar Cookie/Hot Cacao) ----------
   Chỉ bật khi vào từ demo-tone-moi.html (sessionStorage pu-tone=moi) hoặc link có ?tone=moi. Web chính không đổi. */
function toneOn(){try{if(/[?&]tone=moi\b/.test(location.search))sessionStorage.setItem('pu-tone','moi');if(/[?&]tone=cu\b/.test(location.search))sessionStorage.removeItem('pu-tone');return sessionStorage.getItem('pu-tone')==='moi'}catch(e){return false}}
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
  const inl=root=>{(root.querySelectorAll?root.querySelectorAll('[style]'):[]).forEach(e=>doStyle(e.style));if(root.style)doStyle(root.style)};
  sheets();inl(document.documentElement);
  let busy=false;new MutationObserver(ms=>{if(busy)return;busy=true;try{sheets();for(const m of ms){if(m.type==='attributes'){if(m.target.style)doStyle(m.target.style)}else m.addedNodes.forEach(n=>{if(n.nodeType===1)inl(n)})}}finally{busy=false}})
    .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
  const b=document.createElement('div');b.className='pu';b.style.cssText='position:fixed;right:10px;bottom:10px;z-index:2147482500;background:#8f0500;color:#ffecc5;border:2.5px solid #562400;border-radius:999px;padding:6px 14px;font:700 13px "Be Vietnam Pro",system-ui;box-shadow:2px 2px 0 #562400';
  b.innerHTML='✨ Xem thử tone mới · <a href="?tone=cu" style="color:#fff;font-weight:900">Xem tone cũ</a>';document.body.appendChild(b);
}
async function boot(){
  if(!window.PU_CONFIG)await loadScript(ROOT+'config.js');
  if(!window.PU_LESSONS)await loadScript(ROOT+'lessons.js');
  mount();noelDeco();if(toneOn())try{retone()}catch(e){}
  await gate();
  post(row('Vào bài'));
  try{nameSwap()}catch(e){}
  try{document.dispatchEvent(new CustomEvent('pu:ready',{detail:{mode:P.mode,name:P.name,roster:P.roster.slice()}}))}catch(e){}
  for(const s of LOAD)await loadScript(new URL(s,location.href).href);
  dock();freshFiles();
  await loadMusic();if(window.PUM){PUM.onChange(muSync);muSync();PUM.start()}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
