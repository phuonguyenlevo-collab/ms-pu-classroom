/* Kho ảnh lớp — trình chiếu ảnh ở đầu trang chủ + chỗ cô tự thêm/xoá ảnh (chế độ Giáo viên → 📷 Kho ảnh lớp).
   Danh sách ảnh lưu trong Google Sheet như 1 dòng ẩn của tab "Danh sách bài" (id "__kho_anh", cột Tài liệu = JSON danh sách ảnh),
   nên không cần sửa Code.gs. Ảnh cô tải lên đi vào thư mục Drive tài liệu (action 'upload' sẵn có), web tự thu nhỏ ảnh trước khi gửi.
   Mỗi ảnh: {u: link ảnh to, t: link ảnh nhỏ, id: mã file Drive (nếu có), c: chú thích (tuỳ chọn)}.
   Dùng biến chung của index.html qua cầu nối window.PUH (LESSONS, GID, PIN, CFG, TEACH, TVIEW, $, esc, SFX, saveSheet, render). */
(function(){
const H=window.PUH;if(!H)return;
const {GID,CFG,$,esc,SFX,saveSheet,render}=H;
const DEF=Array.from({length:23},(_,i)=>{const n=String(i+1).padStart(2,'0');return {u:'img/lop/lop-'+n+'.jpg',t:'img/lop/lop-'+n+'-n.jpg'}});
const CAP='Những khoảnh khắc cùng Ms. Pu';
const drv=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
const big=p=>p.id?drv(p.id,1600):p.u, small=p=>p.id?drv(p.id,480):(p.t||p.u);
const fb=(img,p,w)=>{if(!p.id)return;img.onerror=()=>{img.onerror=null;img.src='https://drive.google.com/thumbnail?id='+p.id+'&sz=w'+w}};
const row=()=>H.LESSONS.find(l=>l.id===GID);
const list=()=>{const r=row();return r&&Array.isArray(r.files)?r.files:DEF};

const css=document.createElement('style');css.textContent=`
.wrap{max-width:1600px}
section.hero.wrap{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:center;gap:clamp(24px,4vw,72px);padding-block:clamp(20px,3vw,44px) clamp(28px,3.5vw,52px)}
section.hero .copy .xmas{font-size:clamp(30px,3vw,46px)}
section.hero .copy h1{font-size:clamp(40px,4.6vw,76px)}
section.hero .copy .sub{margin:22px 0 26px;font:400 clamp(17px,1.75vw,28px)/1.25 "Paytone One","Be Vietnam Pro",sans-serif;white-space:nowrap;color:var(--garland);letter-spacing:.01em}
@media(max-width:860px){section.hero .copy .sub{font-size:clamp(16px,4.6vw,26px)}}
.hero .cta{display:flex;flex-wrap:wrap;align-items:stretch;gap:12px;margin:0}
.hero .cta .btn{padding:10px 18px;font-size:16px}
.hero .stats{display:contents}
.hero .stats .stat:not(.dlst){display:none}
.hero .stats .dlst{transform:none!important;min-height:52px;padding:8px 16px;gap:10px;font-size:15px;border-radius:14px;box-shadow:4px 4px 0 var(--cacao)}
.hero .stats .dlst b{font-size:22px}
.gthumbs{display:flex;gap:12px;margin-top:30px;overflow-x:auto;padding:4px 6px 10px 2px;scrollbar-width:thin;scroll-snap-type:x mandatory}
.gthumbs button{flex:0 0 auto;width:clamp(96px,10vw,128px);aspect-ratio:4/3;padding:0;border:3px solid var(--cacao);border-radius:12px;overflow:hidden;background:var(--cookie);cursor:pointer;box-shadow:4px 4px 0 var(--cacao);scroll-snap-align:start;transition:transform .15s,box-shadow .15s,opacity .15s;opacity:.78}
.gthumbs button:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 var(--cacao);opacity:1}
.gthumbs button[aria-current=true]{opacity:1;border-color:var(--ribbon);box-shadow:4px 4px 0 var(--ribbon);transform:rotate(-2deg)}
.gthumbs img{width:100%;height:100%;object-fit:cover;display:block}
.gal{margin:0;background:var(--garland);border:3px solid var(--cacao);border-radius:26px;padding:clamp(12px,1.6vw,20px) clamp(12px,1.6vw,20px) 14px;box-shadow:7px 7px 0 var(--cacao);position:relative}
.gstage{position:relative;aspect-ratio:4/3;border:4px solid var(--acc);border-radius:14px;overflow:hidden;background:#1c120c;touch-action:pan-y}
.gsl{position:absolute;inset:0;opacity:0;transition:opacity .7s ease}
.gsl.on{opacity:1;z-index:1}
.gsl .bg{position:absolute;inset:-20px;width:calc(100% + 40px);height:calc(100% + 40px);object-fit:cover;filter:blur(18px) brightness(.7)}
.gsl .fg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.gsl.on .fg{animation:gkb 7s ease-out both}
@keyframes gkb{from{transform:scale(1.04)}to{transform:scale(1)}}
.garr{position:absolute;top:50%;z-index:3;transform:translateY(-50%);width:52px;height:52px;display:grid;place-items:center;border:3px solid var(--cacao);border-radius:50%;background:var(--cookie);color:var(--cacao);font:900 26px/1 system-ui;cursor:pointer;box-shadow:3px 3px 0 var(--cacao);transition:transform .12s}
.garr:hover{transform:translateY(-50%) scale(1.08)}
.garr:active{transform:translateY(-50%) scale(.95)}
.garr.p{left:12px}.garr.n{right:12px}
.gcnt{position:absolute;right:12px;bottom:12px;z-index:3;background:rgba(90,26,10,.82);color:var(--cookie);font-weight:800;font-size:13px;padding:4px 10px;border-radius:999px}
.gplay{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border:0;border-radius:50%;background:rgba(90,26,10,.82);color:var(--cookie);cursor:pointer;font-size:13px}
.gcap{margin:14px 0 2px;text-align:center;color:var(--cookie);font:400 clamp(19px,2vw,26px)/1.2 "Paytone One","Be Vietnam Pro",sans-serif}
.gsub{min-height:1.4em;text-align:center;color:var(--cookie);opacity:.85;font-size:14px;margin:2px 0 0}
.gdots{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-top:8px}
.gdots button{width:10px;height:10px;padding:0;border:0;border-radius:999px;background:rgba(255,223,122,.4);cursor:pointer;transition:width .2s,background .2s}
.gdots button[aria-current=true]{width:26px;background:var(--cookie)}
.gedit{position:absolute;top:-14px;right:18px;z-index:4;border:3px solid var(--cacao);border-radius:999px;background:var(--cookie);color:var(--cacao);font-weight:800;font-size:13px;padding:5px 12px;cursor:pointer;box-shadow:3px 3px 0 var(--cacao)}
.gempty{position:absolute;inset:0;display:grid;place-items:center;color:var(--cookie);font-weight:700;text-align:center;padding:20px}
@media(max-width:860px){section.hero.wrap{grid-template-columns:minmax(0,1fr)}.garr{width:42px;height:42px;font-size:20px}.gthumbs{display:none}}
/* trang quản lý kho ảnh */
.gm-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:6px 0 16px}
.gm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:16px}
.gm-it{border:3px solid var(--cacao);border-radius:16px;background:#fffdf4;overflow:hidden;box-shadow:4px 4px 0 var(--cacao);display:flex;flex-direction:column}
.gm-it.first{border-color:var(--ribbon);box-shadow:4px 4px 0 var(--ribbon)}
.gm-ph{position:relative;aspect-ratio:4/3;background:#1c120c;overflow:hidden}
.gm-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.gm-no{position:absolute;left:8px;top:8px;background:var(--cookie);border:2px solid var(--cacao);border-radius:999px;font-weight:900;font-size:13px;padding:1px 9px}
.gm-it.first .gm-no{background:var(--ribbon);color:var(--cookie)}
.gm-b{display:flex;flex-wrap:wrap;gap:6px;padding:10px}
.gm-b input{flex:1 1 100%;min-height:38px;border:2px solid var(--cacao);border-radius:10px;padding:4px 10px;background:#fff;font-size:14px}
.gm-b button{min-height:38px;padding:4px 10px;border:2px solid var(--cacao);border-radius:10px;background:var(--cookie);font-weight:800;font-size:13px;cursor:pointer}
.gm-b button:disabled{opacity:.35;cursor:default}
.gm-b .del{margin-left:auto;background:#f6d3cf}
.gm-up{display:grid;place-items:center;min-height:200px;border:3px dashed var(--cacao);border-radius:16px;background:var(--lime2);cursor:pointer;font-weight:800;text-align:center;padding:16px;color:var(--cacao)}
.gm-up:hover{background:var(--cookie)}
`;document.head.appendChild(css);

let cur=0,timer=null,paused=false,sig='';
const host=$('gal'),thumbs=$('gThumbs');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

function build(){
  const L=list();sig=JSON.stringify(L);if(cur>=L.length)cur=0;
  host.innerHTML=`${H.TEACH?'<button class="gedit" data-gedit>✏️ Sửa kho ảnh</button>':''}<div class="gstage" tabindex="0">${L.length?L.map((p,i)=>`<div class="gsl" role="group" aria-roledescription="ảnh" aria-label="Ảnh ${i+1} / ${L.length}"><img class="bg" alt="" data-i="${i}"><img class="fg" alt="${esc(p.c||'Ảnh lớp học của Ms. Pu')}" data-i="${i}"></div>`).join(''):'<div class="gempty">Chưa có ảnh nào. Cô sẽ cập nhật sớm nha!</div>'}
  ${L.length>1?'<button class="garr p" aria-label="Ảnh trước">‹</button><button class="garr n" aria-label="Ảnh sau">›</button><button class="gplay" aria-label="Tạm dừng/tự chạy">❚❚</button>':''}${L.length?`<span class="gcnt"></span>`:''}</div>
  <figcaption class="gcap">${CAP}</figcaption><p class="gsub"></p>${L.length>1?`<div class="gdots">${L.map((_,i)=>`<button aria-label="Xem ảnh ${i+1}" data-go="${i}"></button>`).join('')}</div>`:''}`;
  thumbs.innerHTML=L.map((p,i)=>`<button data-go="${i}" aria-label="Xem ảnh ${i+1}"><img loading="lazy" alt="" src="${esc(small(p))}"></button>`).join('');
  thumbs.querySelectorAll('img').forEach((im,i)=>fb(im,L[i],480));
  show(cur,true);
}
function load(i){const L=list();if(!L.length)return;i=(i+L.length)%L.length;const p=L[i];
  host.querySelectorAll(`img[data-i="${i}"]`).forEach(im=>{if(!im.src){fb(im,p,1600);im.src=im.classList.contains('bg')?small(p):big(p)}})}
function show(i,quiet){const L=list();if(!L.length)return;cur=(i+L.length)%L.length;
  host.querySelectorAll('.gsl').forEach((s,k)=>s.classList.toggle('on',k===cur));
  host.querySelectorAll('.gdots button').forEach((b,k)=>b.setAttribute('aria-current',k===cur));
  thumbs.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-current',k===cur));
  const c=host.querySelector('.gcnt');if(c)c.textContent=(cur+1)+' / '+L.length;
  const s=host.querySelector('.gsub');if(s)s.textContent=L[cur].c||'';
  load(cur);load(cur+1);load(cur-1);
  const tb=thumbs.querySelector(`[data-go="${cur}"]`);if(tb&&!quiet&&thumbs.offsetParent)thumbs.scrollTo({left:tb.offsetLeft-thumbs.offsetLeft-8,behavior:'smooth'});
  if(!quiet&&typeof SFX!=='undefined'&&SFX.tap)SFX.tap();
  arm();
}
function arm(){clearTimeout(timer);if(paused||reduce||list().length<2)return;timer=setTimeout(()=>show(cur+1,true),5500)}
host.addEventListener('click',e=>{
  if(e.target.closest('.garr.p'))show(cur-1);else if(e.target.closest('.garr.n'))show(cur+1);
  else if(e.target.closest('.gplay')){paused=!paused;e.target.closest('.gplay').textContent=paused?'▶':'❚❚';arm()}
  else if(e.target.closest('[data-go]'))show(+e.target.closest('[data-go]').dataset.go);
  else if(e.target.closest('[data-gedit]')){H.TVIEW='gal';render();document.getElementById('bai')?.scrollIntoView({behavior:'smooth'})}
});
thumbs.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(+b.dataset.go)});
host.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(cur+1)}});
host.addEventListener('pointerenter',()=>clearTimeout(timer));host.addEventListener('pointerleave',arm);
let sx=null;host.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
host.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1))});
document.addEventListener('visibilitychange',()=>{document.hidden?clearTimeout(timer):arm()});

/* ===== Chế độ giáo viên: quản lý kho ảnh ===== */
let gmsg='',busy=false;
function ensureRow(){let r=row();if(!r){r={id:GID,g:-1,mon:'',loai:'',ten:'Kho ảnh lớp (dòng hệ thống, đừng xoá)',mota:'',an:true,tt:99999,path:'',kieu:'',files:DEF.map(p=>Object.assign({},p))};H.LESSONS.push(r)}if(!Array.isArray(r.files))r.files=[];return r}
function editor(){const L=list();
  return `<p class="thelp">Ảnh ở đây hiện ở khung <b>“${CAP}”</b> đầu trang chủ, tự chuyển ảnh mỗi 5 giây. Ảnh <b>số 1</b> là ảnh nổi bật hiện đầu tiên. Bấm <b>◀ ▶</b> để đổi thứ tự, <b>⭐ Lên đầu</b> để đặt làm ảnh số 1, gõ chú thích nếu muốn. Ảnh mới chị chọn từ máy, web tự thu nhỏ rồi cất vào Google Drive của chị. Mọi thay đổi <b>tự lưu</b>.</p>
  <div class="gm-tools"><b>${L.length} ảnh</b><span class="tmsg" id="gmMsg">${esc(gmsg)}</span></div>
  <div class="gm-grid">${L.map((p,i)=>`<div class="gm-it${i===0?' first':''}"><div class="gm-ph"><img loading="lazy" alt="" src="${esc(small(p))}" data-gi="${i}"><span class="gm-no">${i===0?'⭐ 1 · nổi bật':i+1}</span></div>
    <div class="gm-b"><input data-cap="${i}" placeholder="Chú thích (không bắt buộc)" value="${esc(p.c||'')}" maxlength="90">
    <button data-mv="${i}" data-d="-1" ${i===0?'disabled':''} aria-label="Lùi lên trước">◀</button><button data-mv="${i}" data-d="1" ${i===L.length-1?'disabled':''} aria-label="Ra sau">▶</button>${i?`<button data-top="${i}">⭐ Lên đầu</button>`:''}<button class="del" data-del="${i}">🗑 Xoá</button></div></div>`).join('')}
    <label class="gm-up">${busy?'⏳ Đang tải ảnh lên…':'＋ Thêm ảnh từ máy<br><small style="font-weight:600">chọn được nhiều ảnh một lúc</small>'}<input type="file" accept="image/*" multiple hidden id="gmFile" ${busy?'disabled':''}></label></div>`}
async function persist(msg){gmsg='Đang lưu…';rerender();const s=await saveSheet();gmsg=msg+(/lỗi|không/i.test(s||'')?' · '+s:' · đã lưu');rerender()}
function rerender(){if(H.TEACH&&H.TVIEW==='gal'){render()}else build()}
function shrink(f){return new Promise((res,rej)=>{const url=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.82).split(',')[1])};im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('Không đọc được ảnh'))};im.src=url})}
function bindEditor(){
  const g=$('grid');g.querySelectorAll('img[data-gi]').forEach(im=>fb(im,list()[+im.dataset.gi],480));
  g.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{const r=ensureRow(),i=+b.dataset.mv,j=i+ +b.dataset.d;[r.files[i],r.files[j]]=[r.files[j],r.files[i]];cur=0;persist('Đã đổi thứ tự')});
  g.querySelectorAll('[data-top]').forEach(b=>b.onclick=()=>{const r=ensureRow(),i=+b.dataset.top;r.files.unshift(r.files.splice(i,1)[0]);cur=0;persist('Đã đặt làm ảnh nổi bật')});
  g.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(!confirm('Xoá ảnh này khỏi kho ảnh trên web?'))return;const r=ensureRow();r.files.splice(+b.dataset.del,1);cur=0;persist('Đã xoá ảnh')});
  g.querySelectorAll('[data-cap]').forEach(inp=>inp.onchange=()=>{const r=ensureRow();r.files[+inp.dataset.cap].c=inp.value.trim();persist('Đã lưu chú thích')});
  const fi=$('gmFile');if(fi)fi.onchange=async()=>{const fs=[...fi.files];if(!fs.length)return;
    if(!CFG.scriptUrl){gmsg='Web chưa nối Google Sheet nên chưa tải ảnh lên được.';rerender();return}
    busy=true;const r=ensureRow();let ok=0,bad=0;
    for(let k=0;k<fs.length;k++){gmsg=`Đang tải ảnh ${k+1}/${fs.length}…`;rerender();
      try{const data=await shrink(fs[k]);const name='anh-lop-'+new Date().toISOString().slice(0,10)+'-'+(fs[k].name||'anh').replace(/\.[^.]+$/,'').slice(0,40)+'.jpg';
        const x=await fetch(CFG.scriptUrl,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'upload',pin:H.PIN,name,mime:'image/jpeg',data})});const j=await x.json();
        if(j.ok&&j.id){r.files.push({id:j.id,u:drv(j.id,1600),t:drv(j.id,480)});ok++}else bad++}catch(e){bad++}}
    busy=false;await persist(`Đã thêm ${ok} ảnh`+(bad?` · ${bad} ảnh lỗi (thử lại nhé)`:''))};
}
window.GAL={sync(){const L=JSON.stringify(list());if(L!==sig||!!host.querySelector('[data-gedit]')!==H.TEACH)build()},editor,bindEditor};
build();
})();
