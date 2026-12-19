# -*- coding: utf-8 -*-
# Sinh app.js cho Unit 7 lớp 8 từ khung app.js Đề cương TA7 (oUvbet…) + phần thêm: học từ vựng có hình, word form, ngữ pháp,
# dạng câu mới (ul gạch chân mệnh đề, order sắp xếp thẻ từ, pick nối A–J, input có hình), nghe audio gốc, nhớ tiến độ theo lớp.
import sys
A = open(sys.argv[1], encoding='utf-8').read()
def rep(a, b, cnt=1):
    global A
    if A.count(a) != cnt: raise SystemExit(f'không khớp ({A.count(a)}): {a[:80]}')
    A = A.replace(a, b)

# ---- khoá lưu theo LỚP (PU_CLASS) + trạng thái mới ----
rep("const MODE=window.PU_MODE==='group'?'group':'solo';const KEY='pu-'+LESSON.key+'-'+MODE+(MODE==='solo'?'-'+CLASS_DEFAULT[0]:'');",
    "const MODE=window.PU_MODE==='group'?'group':'solo';const CLS=String(window.PU_CLASS||(MODE==='solo'?CLASS_DEFAULT[0]:'chung'));const KEY='pu-'+LESSON.key+'-'+MODE+'-'+CLS;")
rep("const DEF={fs:1.5,view:'fix',sec:SECS[0].id,",
    "const DEF={fs:1.5,view:'fix',sec:SECS[0].id,scr:{},last:{},hideM:false,hideW:false,")
# ---- giọng: thêm giọng nữ dự phòng ----
rep("VOICE=en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|ryan|maisie/i.test(v.name))",
    "VOICE=en.find(v=>/natural|online/i.test(v.name)&&/aria|jenny|ava|emma|sonia|libby|michelle/i.test(v.name))||en.find(v=>/en-GB/i.test(v.lang)&&/natural|online|libby|sonia|maisie/i.test(v.name))")
# ---- norm: thêm / - … ----
rep(".replace(/[.,!?;:\"()]/g,' ')", ".replace(/[.,!?;:\"()\\/\\u2013\\u2026-]/g,' ')")
# ---- tabs: phần lớn + phần nhỏ ----
rep('const VIEWS=[["timer","⏰ Đồng hồ "+LESSON.min+"\'"],["fix","📝 Sửa bài"],["board","🏆 Điểm & DS lớp"]];',
    'const VIEWS=[["timer","⏰ Đồng hồ "+LESSON.min+"\'"],["fix","📝 Bài học"],["board","🏆 Điểm & DS lớp"]];')
rep("""  $('#sub').innerHTML=S.view==='fix'?SECS.map(s=>{const st=secStat(s);return `<button class="chip${s.check?' ck':''}${S.sec===s.id?' on':''}${st.chk===st.tot?' done':''}" data-sec="${s.id}">${s.tag}. ${esc(s.title)}<i>${st.ok}/${st.tot}</i></button>`}).join(''):''}""",
    """  const cs=SECS.find(x=>x.id===S.sec)||SECS[0];
  $('#sub').innerHTML=S.view==='fix'?`<div class="prow">${LESSON.parts.map(([p,l])=>{const ss=SECS.filter(x=>x.part===p);let ok=0,tot=0;ss.forEach(x=>{const st=secStat(x);ok+=st.ok;tot+=st.tot});return `<button class="chip pc${cs.part===p?' on':''}" data-part="${p}">${l}${tot?`<i>${ok}/${tot}</i>`:''}</button>`}).join('')}</div><div class="srow">${SECS.filter(x=>x.part===cs.part).map(s=>{const st=secStat(s);return `<button class="chip${S.sec===s.id?' on':''}${st.tot&&st.chk===st.tot?' done':''}" data-sec="${s.id}">${s.tag}. ${esc(s.title)}${st.tot?`<i>${st.ok}/${st.tot}</i>`:''}</button>`}).join('')}</div>`:''}""")
rep("""  const c=e.target.closest('[data-sec]');if(c){S.sec=c.dataset.sec;save();renderAll();scrollTo(0,0)}});""",
    """  const pp=e.target.closest('[data-part]');if(pp){const p=pp.dataset.part;goSec((S.last||{})[p]||SECS.find(x=>x.part===p).id);return}
  const c=e.target.closest('[data-sec]');if(c){goSec(c.dataset.sec)}});
function goSec(id){S.sec=id;const s=SECS.find(x=>x.id===id);S.last=S.last||{};S.last[s.part]=id;save();renderAll();scrollTo(0,(S.scr||{})[id]||0)}""")
rep("if(S.view==='fix')SECS.find(s=>s.id===S.sec).items.forEach(it=>syncBlank(it.id))}",
    "if(S.view==='fix')SECS.find(s=>s.id===S.sec).items.forEach(it=>syncBlank(it.id));const au=$('#au');if(au){au.playbackRate=S.rate||1}}")
# ---- rFix: phần học + nghe + panel ----
rep("""function rFix(){const s=SECS.find(x=>x.id===S.sec)||SECS[0];const st=secStat(s);const i=SECS.indexOf(s);""",
    """function rFix(){const s=SECS.find(x=>x.id===S.sec)||SECS[0];if(s.learn)return rLearn(s);const st=secStat(s);const i=SECS.indexOf(s);""")
rep("""  const qs=`<div class="qs">${s.items.map(it=>itemHTML(s,it)).join('')}</div>`;""",
    """  if(s.audio)h+=lisHTML(s);
  const qs=`<div class="qs">${s.items.map(it=>itemHTML(s,it)).join('')}</div>`;""")
rep("""${s.passage?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="passage">${md(s.passage)}</div>`:''}""",
    """${s.passage?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="passage">${md(s.passage)}</div>`:''}${s.panel?`<h3 class="pt">${esc(s.ptitle)}</h3><div class="mpanel">${s.panel}</div>`:''}""")
rep("""${i>0?`<button class="btn" data-x="go" data-d="-1">◀ ${SECS[i-1].tag}</button>`:''}""",
    """${i>0?`<button class="btn" data-x="go" data-d="-1">◀ ${SECS[i-1].tag}</button>`:''}""")
rep("if(k==='go'){const i=SECS.indexOf(s)+(+b.dataset.d);S.sec=SECS[i].id;save();renderAll();scrollTo(0,0);return}",
    "if(k==='go'){const i=SECS.indexOf(s)+(+b.dataset.d);goSec(SECS[i].id);return}")
# ---- itemHTML: dạng mới ----
rep("""  if(it.type==='input'){const inp=""", """  if(it.type==='input'&&it.pic){stem=`<div class="picq"><img src="img/${it.pic}.svg" alt=""><div>${esc(it.q).replace('@@','<b style="color:var(--red)">______</b>')}<div class="mask">${esc(it.hint||'')}</div></div></div>`;body=`<input class="inp w1${done?(r?' right':' wrong'):''}" data-x="inp" value="${esc(a||'')}" placeholder="…" ${done?'readonly':''}>`}
  else if(it.type==='input'){const inp=""")
rep("""  else stem=it.q||'';""", """  else if(it.type==='ul'){const sel=Array.isArray(a)?a:[];const tk=it.q.split(' ');stem=`<div class="ulq">${tk.map((w,i)=>{let c=sel.includes(i)?' on':'';if(done&&i>=it.a[0]&&i<=it.a[1])c+=' key';return `<button class="tok${c}" data-x="tok" data-i="${i}" ${done?'disabled':''}>${esc(w)}</button>`}).join(' ')}</div>`}
  else if(it.type==='order'){const ws=it.q.split(' / ');const sel=Array.isArray(a)?a:[];stem=`<div class="ordw">${ws.map((w,i)=>`<button class="ow2${sel.includes(i)?' used':''}" data-x="ow" data-i="${i}" ${done||sel.includes(i)?'disabled':''}>${esc(w)}</button>`).join('')}</div>`;
    body=`<div class="ordA${done?(r?' right':' wrong'):''}">${sel.length?sel.map((j,k)=>`<button class="oa" data-x="ou" data-k="${k}" ${done?'disabled':''}>${esc(ws[j])}</button>`).join(''):'<span class="ph">Bấm thẻ từ ở trên theo đúng thứ tự…</span>'}${sel.length&&!done?'<button class="btn sm" data-x="ocl">↺ Xếp lại</button>':''}</div>`}
  else if(it.type==='pick'){stem=it.q;body=`<div class="pkb">${it.o.map((L,i)=>{let c='';if(done){if(i===it.a)c=' right';else if(i===a)c=' wrong'}else if(i===a)c=' sel';return `<button class="pk${c}" data-x="pk" data-i="${i}">${L}</button>`}).join('')}</div>`}
  else stem=it.q||'';""")
rep("""  const can=a!=null&&String(a).trim()!==''&&!(it.type==='input'&&it.lead&&String(a).trim()===it.lead);""",
    """  const can=Array.isArray(a)?a.length>0:(a!=null&&String(a).trim()!==''&&!(it.type==='input'&&it.lead&&String(a).trim()===it.lead));""")
rep("""  const keyTxt=it.type==='mcq'?`${L4[it.a]}. ${plain(it.o[it.a])}`:it.type==='tf'?(it.a?'TRUE':'FALSE'):(it.k||it.a).join('  ·  hoặc  ·  ');""",
    """  const keyTxt=it.type==='mcq'?`${L4[it.a]}. ${plain(it.o[it.a])}`:it.type==='tf'?(it.a?'TRUE':'FALSE'):it.type==='pick'?`${it.o[it.a]}. ${plain(it.g)}`:it.type==='ul'?it.k:(it.k||it.a).slice(0,3).join('  ·  hoặc  ·  ');""")
rep("""  const key=U.key||(done&&!r)?`<div class="keyb">🔑 <span class="en">${esc(keyTxt)}</span>${it.type==='input'?` <button class="spk" data-say="${esc(it.a[0])}">🔊</button>`:''}</div>`:'';""",
    """  const sayK=it.type==='input'?(it.k||it.a)[0]:it.type==='order'?it.a[0]:it.type==='ul'?it.q:null;
  const key=U.key||(done&&!r)?`<div class="keyb">🔑 <span class="en">${esc(keyTxt)}</span>${sayK?` <button class="spk" data-say="${esc(sayK)}">🔊</button>`:''}${it.fix?' <span class="fixb">✎ key đã sửa so với file gốc</span>':''}${it.g&&it.type!=='pick'?`<div class="kg">💡 ${it.g}</div>`:''}</div>`:'';""")
rep("""${it.g?`<button class="btn sm" data-x="gp">📐 Mẫu</button>`:''}""", "")
rep("""  return `<div class="q${done?' done':''}" id="${id}"><div class="qh"><span class="qn">${it.n}</span><div class="stem">${stem}</div>${by}</div>${body}${ctl}${key}${gp}</div>`}""",
    """  const sayQ=(it.type==='tf'||it.type==='pick'||(S.sec==='s1'))?`<button class="spk" data-say="${esc(plain(it.q).replace(/^A: /,''))}" title="Nghe câu">🔊</button>`:'';
  return `<div class="q${done?' done':''}" id="${id}"><div class="qh"><span class="qn">${it.n}</span><div class="stem">${stem}</div>${sayQ}${by}</div>${body}${ctl}${key}${gp}</div>`}""")
rep("""function grade(it){const a=S.ans[it.id];if(it.type==='input')return it.a.map(norm).includes(norm(a));return a===it.a}""",
    """function grade(it){const a=S.ans[it.id];if(it.type==='input')return it.a.map(norm).includes(norm(a));
  if(it.type==='ul'){const s=(a||[]).slice().sort((x,y)=>x-y);if(s.length!==it.a[1]-it.a[0]+1)return false;return s.every((v,i)=>v===it.a[0]+i)}
  if(it.type==='order'){const ws=it.q.split(' / ');return it.a.map(norm).includes(norm((a||[]).map(j=>ws[j]).join(' ')))}
  return a===it.a}""")
rep("""  if(k==='opt'&&!done){S.ans[id]=+b.dataset.i;save();rerender(id)}""",
    """  if(k==='opt'&&!done){S.ans[id]=+b.dataset.i;save();rerender(id)}
  else if(k==='pk'&&!done){S.ans[id]=+b.dataset.i;save();rerender(id)}
  else if(k==='tok'&&!done){const i=+b.dataset.i;let s=Array.isArray(S.ans[id])?S.ans[id].slice():[];s=s.includes(i)?s.filter(x=>x!==i):s.concat(i);S.ans[id]=s;save();rerender(id)}
  else if(k==='ow'&&!done){const s=Array.isArray(S.ans[id])?S.ans[id].slice():[];s.push(+b.dataset.i);S.ans[id]=s;save();rerender(id)}
  else if(k==='ou'&&!done){const s=(S.ans[id]||[]).slice();s.splice(+b.dataset.k,1);S.ans[id]=s;save();rerender(id)}
  else if(k==='ocl'&&!done){S.ans[id]=[];save();rerender(id)}""")
rep("""  if(k==='chkall'){let n=0,ok=0;s.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&String(a).trim()!==''&&a!==it.lead){n++;if(doCheck(it.id,true))ok++}});""",
    """  if(k==='chkall'){let n=0,ok=0;s.items.forEach(it=>{const a=S.ans[it.id];if(S.res[it.id]==null&&a!=null&&(Array.isArray(a)?a.length:String(a).trim()!=='')&&a!==it.lead){n++;if(doCheck(it.id,true))ok++}});""")
# âm thanh bấm cho nút mới
rep("""  else if(t.matches('[data-x="opt"],[data-x="tf"]'))sfx('tap');""", """  else if(t.matches('[data-x="opt"],[data-x="tf"],[data-x="pk"],[data-x="tok"],[data-x="ow"],[data-x="ou"]'))sfx('tap');""")
# ---- bảng điểm: nút Kết thúc bài ----
rep("""<button class="btn" data-pt="default">↺ DS gốc</button></div></div>""",
    """<button class="btn" data-pt="default">↺ DS gốc</button><button class="btn pri" data-pt="end">🏁 Kết thúc bài (xoá tiến độ của ${esc(CLS)})</button></div></div>""")
rep("""  else if(k==='allpresent'){S.absent={};sfx('pick')}""",
    """  else if(k==='allpresent'){S.absent={};sfx('pick')}
  else if(k==='end'){if(window.PU&&PU.endLesson){PU.endLesson();return}if(!b.dataset.sure){b.dataset.sure=1;b.textContent='⚠ Bấm lần nữa để xoá tiến độ & về trang chủ';return}window.PU_ENDLESSON();location.href='../../index.html';return}""")


# ---- nghe: không đọc đè lên audio sách, vẽ lại không làm ngắt audio ----
rep("function speak(t){t=plain(t)", "function speak(t){const au0=document.getElementById('au');if(au0&&!au0.paused)return Promise.resolve();t=plain(t)")
rep("function renderKeep(){const y=scrollY;renderAll();scrollTo(0,y)}",
    "function renderKeep(){const y=scrollY;const a=$('#au');const st=a?{t:a.currentTime,p:!a.paused}:null;renderAll();scrollTo(0,y);const b=$('#au');if(st&&b){b.currentTime=st.t;b.playbackRate=S.rate||1;if(st.p)b.play().catch(()=>{})}}")

A = A.replace("/* ================= khởi động ================= */", open(sys.argv[2], encoding='utf-8').read() + "\n/* ================= khởi động ================= */")
rep("S.round=S.round||[];S.by=S.by||{};applyFS();updWho();renderAll();",
    "S.round=S.round||[];S.by=S.by||{};S.scr=S.scr||{};S.last=S.last||{};if(!SECS.some(x=>x.id===S.sec))S.sec=SECS[0].id;applyFS();updWho();renderAll();setTimeout(()=>scrollTo(0,S.scr[S.sec]||0),80);")
open(sys.argv[3], 'w', encoding='utf-8').write(A)
print('ok', len(A))
