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
.gstage{position:relative;aspect-ratio:4/2.75;border-radius:8px;overflow:hidden;background:#33291f;touch-action:pan-y}
.gsl{position:absolute;inset:0;opacity:0;transition:opacity .7s ease}.gsl.on{opacity:1;z-index:1}
.gsl .bg{position:absolute;inset:-20px;width:calc(100% + 40px);height:calc(100% + 40px);object-fit:cover;filter:blur(18px) brightness(.8)}
.gsl .fg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.gsl.on .fg{animation:gkb 7s ease-out both}@keyframes gkb{from{transform:scale(1.04)}to{transform:scale(1)}}
.gcap{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:58px;color:#43301f;font:700 clamp(.95rem,1.5vw,1.3rem)/1.15 Fraunces,serif;text-align:center;text-wrap:balance}
.garr{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--a2);color:#fff;font:700 1.5rem/1 Fraunces,serif}
.gplay,.gcnt{position:absolute;bottom:8px;z-index:3;background:#33291fb8;color:#fff;font:800 13px/1 Nunito,sans-serif}.gplay{left:8px;width:36px;height:36px;border:0;border-radius:50%}.gcnt{right:8px;padding:6px 10px;border-radius:99px}
.gedit{position:absolute;top:8px;right:8px;z-index:4;border:0;border-radius:99px;background:#fffefb;color:#33291f;font-weight:800;font-size:15px;min-height:42px;padding:5px 15px}
.gempty{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-weight:700;text-align:center;padding:20px}
/* trang quản lý kho ảnh */
.gm-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:6px 0 16px}
.gm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:16px}
.gm-it{border-radius:20px;background:var(--card);overflow:hidden;display:flex;flex-direction:column}.gm-it.first{outline:4px solid var(--acc)}
.gm-ph{position:relative;aspect-ratio:4/3;background:#33291f;overflow:hidden}.gm-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.gm-no{position:absolute;left:8px;top:8px;background:var(--card);border-radius:99px;font-weight:800;font-size:14px;padding:3px 11px}.gm-it.first .gm-no{background:var(--acc);color:var(--acT)}
.gm-b{display:flex;flex-wrap:wrap;gap:6px;padding:10px}.gm-b input{flex:1 1 100%;min-height:42px;border:2px solid var(--line);border-radius:12px;padding:4px 10px;background:none;font-size:15px}
.gm-b button{min-height:40px;padding:4px 12px;border:0;border-radius:99px;background:var(--soft);font-weight:800;font-size:14px}.gm-b button:disabled{opacity:.35;cursor:default}.gm-b .del{margin-left:auto;background:#b93a28;color:#fff}
.gm-up{display:grid;place-items:center;min-height:200px;border:3px dashed var(--line);border-radius:20px;background:var(--soft);cursor:pointer;font-weight:800;text-align:center;padding:16px}
`;document.head.appendChild(css);

let cur=0,timer=null,paused=false,sig='';
const host=$('gal');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

function build(){
  const L=list();sig=JSON.stringify(L);if(cur>=L.length)cur=0;
  host.innerHTML=`${H.TEACH?'<button class="gedit" data-gedit>✏️ Sửa kho ảnh</button>':''}<div class="gstage" tabindex="0">${L.length?L.map((p,i)=>`<div class="gsl" role="group" aria-roledescription="ảnh" aria-label="Ảnh ${i+1} / ${L.length}"><img class="bg" alt="" data-i="${i}"><img class="fg" alt="${esc(p.c||'Ảnh lớp học của Ms. Pu')}" data-i="${i}"></div>`).join(''):'<div class="gempty">Chưa có ảnh nào. Cô sẽ cập nhật sớm nha!</div>'}
  ${L.length>1?'<button class="gplay" aria-label="Tạm dừng/tự chạy">❚❚</button>':''}${L.length?`<span class="gcnt"></span>`:''}</div>
  <figcaption class="gcap">${L.length>1?'<button class="garr p" aria-label="Ảnh trước">‹</button>':''}<span class="gten">${CAP}</span>${L.length>1?'<button class="garr n" aria-label="Ảnh sau">›</button>':''}</figcaption>`;
  show(cur,true);
}
function load(i){const L=list();if(!L.length)return;i=(i+L.length)%L.length;const p=L[i];
  host.querySelectorAll(`img[data-i="${i}"]`).forEach(im=>{if(!im.src){fb(im,p,1600);im.src=im.classList.contains('bg')?small(p):big(p)}})}
function show(i,quiet){const L=list();if(!L.length)return;cur=(i+L.length)%L.length;
  host.querySelectorAll('.gsl').forEach((s,k)=>s.classList.toggle('on',k===cur));
  const c=host.querySelector('.gcnt');if(c)c.textContent=(cur+1)+' / '+L.length;
  host.querySelector('.gten').textContent=L[cur].c||CAP;
  load(cur);load(cur+1);load(cur-1);
  if(!quiet&&typeof SFX!=='undefined'&&SFX.tap)SFX.tap();
  arm();
}
function arm(){clearTimeout(timer);if(paused||reduce||list().length<2)return;timer=setTimeout(()=>show(cur+1,true),5500)}
host.addEventListener('click',e=>{
  if(e.target.closest('.garr.p'))show(cur-1);else if(e.target.closest('.garr.n'))show(cur+1);
  else if(e.target.closest('.gplay')){paused=!paused;e.target.closest('.gplay').textContent=paused?'▶':'❚❚';arm()}
  else if(e.target.closest('[data-gedit]')){H.TVIEW='gal';render();document.getElementById('head')?.scrollIntoView({behavior:'smooth'})}
});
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
