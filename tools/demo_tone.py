"""Tạo demo-tone-moi.html từ index.html: tone Marshmallow/Ribbon/Garland/Sugar Cookie/Hot Cacao + phân loại mới.
Chạy: python3 tools/demo_tone.py apply  (ĐÃ ÁP DỤNG 09/12/2026 — đừng chạy lại trên index.html đã đổi)"""
import sys
src = open('index.html', encoding='utf-8').read()
s = src
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (a[:80], c)
    s = s.replace(a, b)

# fonts
rep('family=Mountains+of+Christmas:wght@700', 'family=Mountains+of+Christmas:wght@700&family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Great+Vibes')
# palette
rep(':root{color-scheme:light;--lime:#c9f56b;--lime2:#e9fbc0;--pine:#0f3d2a;--ink:#111;--red:#e63946;--sky:#4aa8ff;--paper:#f6fbe9;--mute:#4d5a4f}',
    ':root{color-scheme:light;--lime:#ffecc5;--lime2:#fff4dc;--pine:#044529;--ink:#562400;--txt:#3a1806;--red:#8f0500;--sky:#044529;--paper:#fffbe9;--mute:#7a5843;--cookie:#ffecc5;--cacao:#562400;--ribbon:#8f0500;--garland:#044529}')
rep('#0f3d2a10', '#5624000f', 2)
rep('rgba(15,61,42,.5)', 'rgba(86,36,0,.45)')
# snow: soft cocoa outline so it shows on cream
rep("cx.strokeStyle='rgba(74,168,255,.85)'", "cx.strokeStyle='rgba(143,5,0,.55)'")
rep("rgba(74,130,190,.45)", "rgba(86,36,0,.28)", 2)
# grade colours from the palette
rep("""{g:0,c:'#ff5d8f',d:'Cambridge Starters',n:'Starters'},
 {g:6,c:'#e63946',d:'Global Success 6'},
 {g:7,c:'#1f9a5a',d:'GS7 · EMG'},
 {g:8,c:'#2f7cf0',d:'GS8 · Maths · Science'},
 {g:9,c:'#8b4dff',d:'GS9 · Science 9'},
 {g:10,c:'#f08a00',d:'Global Success 10'}""",
"""{g:0,c:'#b8473f',d:'Cambridge Starters',n:'Starters'},
 {g:6,c:'#8f0500',d:'Global Success 6'},
 {g:7,c:'#044529',d:'GS7 · EMG'},
 {g:8,c:'#562400',d:'GS8 · Maths · Science'},
 {g:9,c:'#2e6b4c',d:'GS9 · Science 9'},
 {g:10,c:'#9c5a1f',d:'Global Success 10'}""")
rep("const TC={'Kiểm tra':'#ffd6d9','Thi thử':'#ffd6d9','Ôn tập':'#e9fbc0','Vocab':'#d9ecff','Bài giảng':'#fff1c2','Luyện tập':'#ece1ff','Trò chơi':'#ffe0c7','Thí nghiệm':'#d6f5ea'};",
    "const TC={'Kiểm tra':'#f6d3cf','Thi thử':'#f6d3cf','Ôn tập':'#ffecc5','Vocab':'#d6e7dc','Bài giảng':'#fbe2c4','Luyện tập':'#efe0d3','Trò chơi':'#f8d8c6','Thí nghiệm':'#d6e7dc'};")
rep("const MQ='MERRY CHRISTMAS ✦ ÔN THI CUỐI KÌ 1 ✦ ENGLISH ✦ MATHS ✦ SCIENCE ✦ HỌC MÀ NHƯ CHƠI ✦ ';",
    "const MQ='Merry Christmas ❦ Ôn thi cuối kì 1 ❦ English ❦ Maths ❦ Science ❦ Học mà như chơi ❦ ';")

# ---------- new categorise: Mục + Môn rows, sections grouped by subject, collapsible ----------
rep("""  $('subs').innerHTML=KIEUS.filter(k=>k[0]==='Tất cả'||hk.has(k[0])).map(k=>`<button class="chip" aria-pressed="${k[0]===kieu}" data-k="${k[0]}">${k[1]}</button>`).join('')+'<span class="sep"></span>'+subs.map(s=>`<button class="chip" aria-pressed="${s===sub}" data-s="${esc(s)}">${s==='Tất cả'?'Mọi môn':esc(s)}</button>`).join('')};""",
"""  const cnt=f=>inG.filter(f).length;
  $('subs').innerHTML='<div class="frow"><span class="flab">Mục</span><div class="fseg">'+KIEUS.filter(k=>k[0]==='Tất cả'||hk.has(k[0])).map(k=>`<button class="chip" aria-pressed="${k[0]===kieu}" data-k="${k[0]}">${k[0]==='Tất cả'?'Tất cả':k[1]}<small>${cnt(a=>k[0]==='Tất cả'||a[9]===k[0])}</small></button>`).join('')+'</div></div>'
   +'<div class="frow"><span class="flab">Môn</span>'+subs.map(s=>`<button class="chip mon" aria-pressed="${s===sub}" data-s="${esc(s)}">${s==='Tất cả'?'✦ Mọi môn':(MI[s]||'📒')+' '+esc(s)}</button>`).join('')+'</div>'};
const MI={English:'🇬🇧',Maths:'➗',Science:'🔬',Khác:'📒'};
const SHUT=new Set(LSx.get('pu-shut',[]));""")
rep("""  const sec=(k,t)=>{const l=list.filter(a=>a[9]===k);return l.length?`<div class="sec">${t}<small>${l.length} bài</small></div>`+l.map(card).join(''):''};
  $('grid').innerHTML=list.length?(kieu==='Tất cả'&&new Set(list.map(a=>a[9])).size>1?sec('Ôn tập','📝 Ôn tập & kiểm tra')+sec('Dạy học','📖 Dạy học'):list.map(card).join('')):'<div class="empty">Chưa có bài phù hợp. Em thử chọn môn khác hoặc xoá ô tìm kiếm nhé.</div>';""",
"""  const bySub=l=>{const ms=[...new Set(l.map(a=>a[1]))];if(ms.length<2||sub!=='Tất cả')return `<div class="grid2">${l.map(card).join('')}</div>`;
    return ms.map(m=>{const x=l.filter(a=>a[1]===m);return `<div class="msub"><span class="mic">${MI[m]||'📒'}</span>${esc(m)}<small>${x.length} bài</small></div><div class="grid2">${x.map(card).join('')}</div>`}).join('')};
  const sec=(k,t,note)=>{const l=list.filter(a=>a[9]===k);if(!l.length)return '';const key=grade+':'+k,shut=SHUT.has(key);
    return `<section class="blk${shut?' shut':''}" data-key="${esc(key)}"><button class="sec" aria-expanded="${!shut}"><span class="sec-t">${t}</span><small>${l.length} bài</small><em>${note}</em><i class="chev">⌄</i></button><div class="blk-b">${bySub(l)}</div></section>`};
  $('grid').innerHTML=list.length?(sec('Ôn tập','📝 Ôn tập & kiểm tra','Đề thi thử, kiểm tra, ôn cuối kì')+sec('Dạy học','📖 Dạy học','Bài giảng, vocab, trò chơi trên lớp')):'<div class="empty">Chưa có bài phù hợp. Em thử chọn môn khác hoặc xoá ô tìm kiếm nhé.</div>';""")
rep("$('grid').addEventListener('click',e=>{const dl=e.target.closest('[data-dl]');",
    "$('grid').addEventListener('click',e=>{const sh=e.target.closest('.blk>.sec');if(sh){const b=sh.parentNode,k=b.dataset.key;b.classList.toggle('shut');sh.setAttribute('aria-expanded',!b.classList.contains('shut'));b.classList.contains('shut')?SHUT.add(k):SHUT.delete(k);LSx.set('pu-shut',[...SHUT]);SFX.tap();return}const dl=e.target.closest('[data-dl]');")

# demo banner
APPLY='apply' in sys.argv
if not APPLY: rep('<canvas id="sky" aria-hidden="true"></canvas>',
    '<div class="demo-ban">✨ <b>Bản xem thử tone màu mới</b> · chỉ để cô duyệt, web chính chưa đổi · bấm vào bài bất kỳ để xem tone mới bên trong bài · <a href="index.html" onclick="try{sessionStorage.removeItem(\'pu-tone\')}catch(e){}">Về web chính</a></div><script>try{sessionStorage.setItem(\'pu-tone\',\'moi\')}catch(e){}</script>\n<canvas id="sky" aria-hidden="true"></canvas>')

THEME = r"""
<style>
/* ===== DEMO TONE: Marshmallow #fffbe9 · Ribbon #8f0500 · Garland #044529 · Sugar Cookie #ffecc5 · Hot Cacao #562400 ===== */
body{color:var(--txt)}
.demo-ban{position:relative;z-index:60;background:var(--ribbon);color:var(--cookie);text-align:center;padding:9px 14px;font-weight:700;font-size:14.5px;border-bottom:3px solid var(--cacao)}
.demo-ban a{color:#fff;font-weight:900}
.logo{color:var(--cacao)}
.logo i{background:var(--ribbon);color:var(--cookie);font-family:"Great Vibes",cursive;font-size:26px;font-weight:400}
.logo b{font-family:"Playfair Display",serif;font-style:italic;font-weight:900}
.pill,.snowc{background:#fffdf4}
.pill[aria-pressed=true]{background:var(--cookie)}
.copy .xmas{font:400 clamp(40px,4.6vw,58px)/1 "Great Vibes",cursive;color:var(--ribbon);margin-bottom:4px}
.copy h1{font-family:"Playfair Display",serif;font-weight:900;font-style:italic;letter-spacing:-.01em;color:var(--cacao)}
.copy h1 span{background:var(--ribbon);color:var(--cookie);border-color:var(--cacao)}
.copy .sub{font-family:"Playfair Display",serif;color:var(--garland)}
.btn{background:var(--garland);color:var(--cookie)}
.btn.alt{background:#fffdf4;color:var(--cacao)}
.stat{background:#fffdf4}
.stat:nth-child(1){background:var(--cookie)}
.stat:nth-child(2){background:var(--garland);color:var(--cookie)}
.stat:nth-child(3){background:#f6d3cf}
.stat b{font-family:"Playfair Display",serif}
.mq{background:var(--garland);color:var(--cookie)}
.mq div{font:700 italic 22px/1 "Playfair Display",serif;letter-spacing:.02em}
.dock{background:color-mix(in srgb,var(--paper) 94%,transparent)}
.seg{background:#fffdf4}
.seg button{color:var(--cacao)}
.head h2{font-family:"Playfair Display",serif;font-weight:900;color:var(--cacao)}
.card{background:#fffdf4}
.card .bar{color:var(--cookie)}
.card h3{color:var(--cacao)}
.go{border-top-color:#ecd9bd}
.go b{background:var(--cookie)}
.chip{background:#fffdf4;color:var(--cacao)}
.chip[aria-pressed=true]{background:var(--cacao);color:var(--cookie)}
.chip small{margin-left:6px;font-size:12px;opacity:.75}
.dlb{background:var(--cookie)}
footer{background:var(--garland);color:var(--cookie)}
.empty{background:#fffdf4}
.tbar{background:var(--cookie)}
.tt{background:#fffdf4}.tt th{background:var(--garland);color:var(--cookie)}
.fitem{background:var(--lime2)}
/* bộ lọc 2 hàng: Mục / Môn */
.subs{flex-direction:column;align-items:flex-start;gap:8px}
.frow{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.flab{min-width:44px;font:900 italic 15px/1 "Playfair Display",serif;color:var(--ribbon)}
.fseg{display:flex;gap:4px;padding:4px;border:2.5px solid var(--cacao);border-radius:999px;background:#fffdf4}
.fseg .chip{border:0;min-height:38px}
.chip.mon{min-height:38px;font-size:13.5px}
/* mục lớn gập/mở + nhóm theo môn */
.grid{display:block}
.blk{margin-bottom:28px;border:3px solid var(--cacao);border-radius:20px;background:color-mix(in srgb,#fffdf4 70%,transparent);box-shadow:5px 5px 0 var(--cacao);overflow:hidden}
.blk>.sec{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;padding:14px 20px;cursor:pointer;background:var(--ribbon);color:var(--cookie)}
.blk:nth-of-type(2)>.sec{background:var(--garland)}
.blk>.sec:after{display:none}
.sec-t{font:900 italic clamp(22px,2.4vw,28px)/1.1 "Playfair Display",serif}
.blk>.sec small{font-weight:800;font-size:13px;background:var(--cookie);color:var(--cacao);border:2px solid var(--cacao);border-radius:999px;padding:2px 10px;font-style:normal}
.blk>.sec em{font-style:normal;font-weight:600;font-size:14px;opacity:.85;flex:1}
.chev{font-style:normal;font-size:26px;line-height:1;transition:transform .2s}
.blk.shut .chev{transform:rotate(-90deg)}
.blk.shut .blk-b{display:none}
.blk-b{padding:18px 20px 22px}
.msub{display:flex;align-items:center;gap:10px;margin:6px 0 12px;font:900 italic 20px/1 "Playfair Display",serif;color:var(--cacao)}
.msub+.grid2{margin-bottom:22px}
.msub small{font:800 12.5px/1 "Be Vietnam Pro";background:var(--cookie);border:2px solid var(--cacao);border-radius:999px;padding:3px 10px}
.msub:after{content:"";flex:1;height:2px;background:repeating-linear-gradient(90deg,var(--cacao) 0 8px,transparent 8px 14px)}
.mic{display:grid;place-items:center;width:36px;height:36px;border:2.5px solid var(--cacao);border-radius:50%;background:var(--cookie);font-size:18px;font-style:normal}
.grid2{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:20px}
.grid.teach .blk{display:none}
.fseg .chip{white-space:nowrap}
@media(max-width:600px){.fseg{max-width:100%;overflow-x:auto;scrollbar-width:none}.blk>.sec{padding:12px 14px}.blk>.sec em{flex:1 1 100%;order:3;font-size:13px}.chev{margin-left:auto}.blk-b{padding:14px 12px 18px}}
</style>
"""
rep('</body>', THEME + '</body>')
if not APPLY: rep('<title>Ms.Uyên (Pu) Classroom</title>', '<title>Xem thử tone mới · Ms.Uyên (Pu) Classroom</title>')
open('index.html' if APPLY else 'demo-tone-moi.html', 'w', encoding='utf-8').write(s)
print('ok')
