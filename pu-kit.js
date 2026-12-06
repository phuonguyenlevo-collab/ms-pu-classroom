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
const SFX={
 tap(){bell(1568,0,.3,.1)},
 pick(){[784,988,1175,1568].forEach((f,i)=>bell(f,i*.08,.5,.13));jingle(0,.5)},
 ok(){[[659,0],[659,.14],[659,.28],[659,.5],[659,.64],[659,.78],[659,1],[784,1.14],[523,1.28],[587,1.42],[659,1.56]].forEach(([f,t])=>bell(f,t,.45,.15));jingle(0,1.8)},
 no(){tone(392,0,.25,.16,'triangle');tone(311,.22,.45,.16,'triangle')},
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
function row(type,extra){const m=lessonMeta();return Object.assign({t:new Date().toISOString(),ten:P.name,id:LID,bai:m.ten||document.title,khoi:m.g||'',loai:type,che_do:P.mode==='group'?'Cả lớp':'Cá nhân'},extra||{})}

/* ---------- trạng thái ---------- */
const P=window.PU={name:'',mode:'solo',roster:[],start:Date.now(),sfx:k=>{try{SFX[k]&&SFX[k]()}catch(e){}},
  report(score){return post(row('Nộp bài',score))},call:n=>n||(P.mode==='group'?'cả lớp':P.name)||DEFNAME(),
  saveRoster(r){P.roster=r.slice();LS.set(rosterKey(),P.roster)}};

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
.pu-link{background:none;border:0;color:#0f3d2a;font-weight:800;text-decoration:underline;cursor:pointer;font-size:14px;padding:6px 0}
.pu-dock{position:fixed;left:12px;bottom:12px;z-index:2147482000;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:calc(100vw - 24px)}
.pu-dock button{min-height:42px;padding:6px 12px;border:2.5px solid #111;border-radius:999px;background:#fff;color:#111;font-weight:800;font-size:13.5px;cursor:pointer;box-shadow:2px 2px 0 #111}
.pu-dock .pu-me{background:#c9f56b}.pu-dock .pu-tg{background:#0f3d2a;color:#fff}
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

/* ---------- cổng hỏi tên ---------- */
const rosterKey=()=>'pu-roster-g'+(lessonMeta().g||'x');
function gate(){return new Promise(done=>{
  const m=lessonMeta();const last=LS.get('pu-name','');
  const box=el(`<div class="pu-ov"><div class="pu-card">
   <p class="pu-x">Merry Christmas!</p><h2>${esc(m.ten||document.title)}</h2>
   <p>Nhập tên của em để cô biết ai đã vào làm bài nhé.</p>
   <input class="pu-in" id="puName" maxlength="40" placeholder="Tên của em…" value="${esc(last)}" autocomplete="off">
   <div class="pu-row"><button class="pu-btn main" id="puGo">Vào làm bài →</button><button class="pu-link" id="puAnon">Không nhập tên (gọi là ${esc(DEFNAME())})</button></div>
   <hr style="border:0;border-top:2px dashed #cfd8c4;margin:16px 0 6px">
   <button class="pu-link" id="puGroup">Giáo viên: cả lớp cùng làm trên máy chiếu</button>
   <div id="puG" style="display:none"><p>Danh sách lớp (mỗi dòng một tên, thêm bớt thoải mái). Lớp chỉ có 1 em thì ghi 1 tên.</p>
   <textarea class="pu-ta" id="puRoster" placeholder="Nguyễn Văn A&#10;Trần Thị B"></textarea>
   <div class="pu-row"><button class="pu-btn lime" id="puGroupGo">Bắt đầu cả lớp →</button></div></div>
  </div></div>`);
  const inp=box.querySelector('#puName');setTimeout(()=>inp.focus(),50);
  const fin=(name,mode,roster)=>{P.name=name;P.mode=mode;P.roster=roster;window.PU_STUDENT=name;window.PU_MODE=mode;window.PU_ROSTER=roster;box.remove();SFX.pick();done()};
  box.querySelector('#puGo').onclick=()=>{const n=inp.value.trim().replace(/\s+/g,' ');if(!n){inp.focus();inp.style.borderColor='#e63946';return}LS.set('pu-name',n);fin(n,'solo',[n])};
  inp.onkeydown=e=>{if(e.key==='Enter')box.querySelector('#puGo').click()};
  box.querySelector('#puAnon').onclick=()=>fin(DEFNAME(),'solo',[DEFNAME()]);
  box.querySelector('#puGroup').onclick=()=>{const g=box.querySelector('#puG');g.style.display='block';box.querySelector('#puRoster').value=(LS.get(rosterKey(),[])).join('\n');box.querySelector('#puRoster').focus()};
  box.querySelector('#puGroupGo').onclick=()=>{const r=box.querySelector('#puRoster').value.split('\n').map(s=>s.trim()).filter(Boolean);LS.set(rosterKey(),r);fin('Cả lớp · Khối '+(lessonMeta().g||''),'group',r)};
})}

/* ---------- thanh công cụ ---------- */
let panel=null;const closePanel=()=>{if(panel){(panel.parentNode||panel).remove();panel=null}};
function openPanel(h){closePanel();panel=el(`<div class="pu-panel">${h}</div>`).firstElementChild;return panel}
function dock(){
  const b=[`<button class="pu-tg" data-a="min" title="Thu gọn">≡</button>`,`<button class="pu-me" data-a="me">${esc(P.mode==='group'?'Cả lớp':P.name)}</button>`];
  if(TOOLS.includes('timer'))b.push('<button data-a="timer">Đồng hồ</button>');
  if(TOOLS.includes('random')&&P.mode==='group')b.push('<button data-a="random">Gọi tên</button>');
  if(TOOLS.includes('board'))b.push('<button data-a="board">Bảng ghi chú</button>');
  b.push('<button data-a="submit">Nộp bài</button>',`<button data-a="home">Trang chủ</button>`);
  const d=el(`<div class="pu-dock">${b.join('')}</div>`).firstElementChild;
  d.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;SFX.tap();const k=a.dataset.a;
    if(k==='min'){d.classList.toggle('min');closePanel()}
    else if(k==='me')meP();else if(k==='timer')timerP();else if(k==='random')randomP();else if(k==='board')board();else if(k==='submit')submit();
    else if(k==='home')location.href=ROOT+'index.html'});
}
function meP(){const p=openPanel(`<h3>${P.mode==='group'?'Cả lớp đang làm':'Xin chào '+esc(P.name)+'!'}</h3><p>Bài: ${esc(lessonMeta().ten||'')}</p><div class="pu-row"><button class="pu-btn" data-x="change">Đổi tên / chế độ</button><button class="pu-btn" data-x="close">Đóng</button></div>`);
  p.onclick=e=>{const x=e.target.closest('[data-x]');if(!x)return;if(x.dataset.x==='change'){LS.set('pu-name','');location.reload()}else closePanel()}}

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

/* gọi tên ngẫu nhiên – chia đều */
const RK=()=>'pu-callbag-'+rosterKey();
function randomP(){const st=LS.get(RK(),{done:[],off:[]});const R=P.roster;
 const p=openPanel(`<h3>Gọi tên ngẫu nhiên</h3><div class="pu-big" id="puPick">${R.length?'Ai đây nhỉ?':'Chưa có tên'}</div>
 <div class="pu-row"><button class="pu-btn red" data-x="pick">Quay tên</button><button class="pu-btn" data-x="new">Lượt mới</button><button class="pu-btn" data-x="close">Đóng</button></div>
 <p>Bấm vào tên để đánh dấu vắng/có mặt. Đã gọi: ${st.done.length}/${R.length-st.off.length}</p>
 <div class="pu-names">${R.map(n=>`<span class="${st.off.includes(n)?'off':st.done.includes(n)?'done':''}" data-n="${esc(n)}">${esc(n)}</span>`).join('')}</div>
 <div class="pu-row"><input class="pu-in" id="puAdd" placeholder="Thêm tên…" style="flex:1;margin:0;font-size:16px;min-height:44px"><button class="pu-btn" data-x="add">Thêm</button></div>`);
 p.onclick=e=>{const n=e.target.closest('[data-n]'),x=e.target.closest('[data-x]');
  if(n){const v=n.dataset.n;st.off=st.off.includes(v)?st.off.filter(z=>z!==v):st.off.concat(v);LS.set(RK(),st);return randomP()}
  if(!x)return;const k=x.dataset.x;
  if(k==='pick'){let pool=R.filter(z=>!st.off.includes(z)&&!st.done.includes(z));if(!pool.length){st.done=[];pool=R.filter(z=>!st.off.includes(z))}if(!pool.length)return;
    const big=p.querySelector('#puPick');let i=0;const spin=setInterval(()=>{big.textContent=pool[Math.floor(Math.random()*pool.length)];SFX.tap();if(++i>12){clearInterval(spin);const w=pool[Math.floor(Math.random()*pool.length)];st.done.push(w);LS.set(RK(),st);big.textContent=w;SFX.pick();setTimeout(()=>{randomP();p.isConnected||0;const b2=document.getElementById('puPick');if(b2)b2.textContent=w},900)}},90)}
  else if(k==='new'){st.done=[];LS.set(RK(),st);randomP()}
  else if(k==='add'){const v=p.querySelector('#puAdd').value.trim();if(v&&!R.includes(v)){R.push(v);LS.set(rosterKey(),R);randomP()}}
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
 const txt=sc?`${sc.dung}/${sc.tong} câu đúng`+(sc.chua?` · còn ${sc.chua} câu chưa làm`:''):'Bài này chưa tự chấm điểm, cô sẽ ghi nhận em đã làm xong.';
 const p=openPanel(`<h3>Nộp bài nha ${esc(P.call())}?</h3><p>${esc(txt)}</p><p>Thời gian: khoảng ${mins} phút.</p><div class="pu-row"><button class="pu-btn main" data-x="ok">Nộp cho cô</button><button class="pu-btn" data-x="close">Làm tiếp</button></div>`);
 p.onclick=async e=>{const x=e.target.closest('[data-x]');if(!x)return;if(x.dataset.x!=='ok')return closePanel();
  const base={diem:sc?sc.dung:'',tong:sc?sc.tong:'',phut:mins};
  if(sc&&sc.lop&&P.mode==='group'){for(const [n,pt] of Object.entries(sc.lop)){await post(Object.assign(row('Điểm cả lớp',{diem:pt,tong:'',phut:mins}),{ten:n}))}}
  const ok=await post(row('Nộp bài',base));closePanel();SFX.ok();
  toast(ok?'Cô đã nhận bài của '+P.call()+' rồi nha!':'Đã lưu, máy sẽ gửi cho cô khi có mạng/khi cô nối Sheet.')}}

/* ---------- khởi động ---------- */
async function boot(){
  if(!window.PU_CONFIG)await loadScript(ROOT+'config.js');
  if(!window.PU_LESSONS)await loadScript(ROOT+'lessons.js');
  mount();await gate();
  post(row('Vào bài'));
  for(const s of LOAD)await loadScript(new URL(s,location.href).href);
  dock();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
