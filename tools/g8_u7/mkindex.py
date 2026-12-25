import sys
s=open('/home/user/ms-pu-classroom/bai/oUvbetnUQUueUt6eqDlgIq/index.html',encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
rep('<title>Đề cương tổng hợp Cuối HK1 · Tiếng Anh 7</title>','<title>Unit 7 · Environmental Protection · Tiếng Anh 8</title>')
rep('<div class="brand">🎄 Tiếng Anh 7 · <span class="xmas" style="font-size:21px">Đề cương tổng hợp Cuối kì 1</span><small>Units 1–6 · 9 dạng bài · Ms.Uyên (Pu)</small></div>',
    '<div class="brand">🌏 Tiếng Anh 8 · <span class="xmas" style="font-size:21px">Unit 7 · Environmental Protection</span><small>Global Success · Worksheet Ms.Uyên (Pu) · <span id="clsn"></span></small></div>')
rep('data-id="oUvbetnUQUueUt6eqDlgIq" data-load="data.js,audio.js,app.js"','data-id="S8ktWAYL2PBzrZAmRQgcWe" data-load="data.js,audio.js,app.js?v=1225"')
CSS='''
/* ---- Unit 7: thanh phần lớn / phần nhỏ ---- */
#sub{flex-direction:column;gap:6px}
.prow,.srow{display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}
.chip.pc{font-size:15px;min-height:38px;border-width:2.5px}
.srow .chip{font-size:13px;min-height:30px;background:rgba(255,255,255,.08)}
.srow .chip.on{background:#fff}
/* ---- học từ vựng ---- */
.lbar{padding:.6rem 1rem;margin-bottom:.9rem;display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}
.lnote{color:var(--mute);font-size:.82rem;font-style:italic}
.vgrp{margin:0 0 1.2rem}
.vgrp h2{font-size:1.25rem;margin:.2rem 0 .6rem;color:var(--red);display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
.vgrp h2 small{font-size:.85rem;color:var(--mute);font-weight:600;font-style:italic}
.vcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,17.5rem),1fr));gap:.6rem}
.vcard{display:flex;gap:.7rem;align-items:center;background:#fff;border:2px solid var(--line);border-radius:1rem;padding:.55rem .7rem;cursor:pointer;transition:transform .15s,box-shadow .15s}
.vcard:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(143,5,0,.12);border-color:var(--gold)}
.vcard.play{border-color:var(--green);background:#e4efe7;box-shadow:0 0 0 3px var(--green)}
.vcard img{width:3.4rem;height:3.4rem;flex:none}
.vcard .vt{flex:1}.vcard .w b{font-size:1.08rem;color:var(--ink)}
.vcard .m{font-weight:700;color:var(--green2);font-size:.92rem}
.vcard .ex{font-size:.8rem;color:var(--mute);font-style:italic;margin-top:.15rem}
.vcard.hm .m,.vcard.hm .ex{filter:blur(6px);user-select:none}
.vcard.hw .w,.vcard.hw .ipa,.vcard.hw .ex{filter:blur(7px);user-select:none}
.wfbox{padding:.6rem;overflow-x:auto}
.wft{border-collapse:collapse;width:100%;font-size:.95rem}
.wft th{background:var(--green);color:#fff;padding:.4rem .5rem;text-align:left}
.wft td{border-bottom:1px solid var(--line);padding:.35rem .5rem;vertical-align:top}
.wft tr:nth-child(odd) td{background:#fffdf4}
.wft td.vn{color:var(--mute);font-style:italic;font-size:.85rem}
.wft td.cov{background:repeating-linear-gradient(-45deg,#f0d6ad 0 8px,#ffecc5 8px 16px)!important;cursor:pointer}
.wft td.cov>*{visibility:hidden}
.wfw{font:inherit;font-weight:700;border:none;background:none;color:var(--red2);cursor:pointer;padding:0 .1rem;border-radius:.3rem}
.wfw:hover{background:var(--soft)}.wfi{display:inline-flex;flex-direction:column;vertical-align:top;margin:0 .1rem .15rem}.wm{display:none;font-size:.78em;font-weight:600;color:var(--green);font-style:italic;line-height:1.25;padding:.05rem .3rem;background:#eef7ee;border-radius:.35rem;max-width:12rem}.wm.on{display:block}.cov .wm{visibility:hidden}.wfw.big{font-size:1.15rem;border:2px solid var(--line);background:#fff;border-radius:.7rem;padding:.2rem .7rem;margin:.2rem}
.wfw.big b{color:var(--green);text-decoration:underline}
.wft small{color:var(--mute);font-size:.75rem}.neq{color:var(--red)}.dash{color:#c9b08a}
.gform{padding:1rem 1.2rem;margin-bottom:.9rem;text-align:center;border:3px solid var(--green)}
.gform .f{font-size:1.35rem;font-weight:800}.gform .s{color:var(--mute);margin:.3rem 0}.gform .ex{font-size:1.1rem}
.icl{background:#e4efe7;color:var(--green2);border-radius:.4rem;padding:0 .35rem;font-weight:700}
.dcl{background:#f7e3de;color:var(--red);border-radius:.4rem;padding:0 .35rem;font-weight:700}
.grows{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,22rem),1fr));gap:.7rem;margin-bottom:.9rem}
.grow{padding:.7rem 1rem;border-left:6px solid var(--red)}
.grow .gl{font-weight:800;color:var(--red);font-size:.85rem;text-transform:uppercase;letter-spacing:.06em}
.grow .gs{font-weight:800;font-size:1.05rem;margin:.15rem 0}.grow .ge{font-style:italic}.grow .ge b{color:var(--red)}
.grow .gn2{font-size:.85rem;color:var(--mute);margin-top:.2rem}
.gnotes{padding:.7rem 1rem}.gnotes h3{margin:0 0 .4rem;color:var(--green)}.gnotes div{margin:.3rem 0}.gnotes b{color:var(--red)}
.prc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));gap:.8rem;margin-bottom:.8rem}
.pcard{padding:.8rem 1rem}.pcard h2{margin:0 0 .3rem;color:var(--red)}.pcard p{margin:0 0 .4rem;color:var(--mute)}
.pair{display:inline-flex;align-items:center;gap:.2rem;margin:.2rem .6rem}
/* ---- dạng câu mới ---- */
.picq{display:flex;gap:.9rem;align-items:center}.picq img{width:5rem;height:5rem;flex:none}
.mask{font-family:"Source Serif 4",serif;font-weight:700;letter-spacing:.12em;color:var(--green);margin-top:.2rem}
.ulq{line-height:2.2}
.tok{font:inherit;font-size:1.05rem;border:none;background:none;border-bottom:3px solid transparent;padding:0 .1rem;cursor:pointer;color:inherit}
.tok:hover{background:var(--soft)}.tok.on{border-bottom-color:var(--red);background:#f7e3de;color:var(--red);font-weight:700}
.tok.key{box-shadow:inset 0 -3px 0 var(--ok);color:var(--ok);font-weight:800}
.ordw{display:flex;flex-wrap:wrap;gap:.4rem}
.ow2{font:inherit;font-weight:700;border:2px solid var(--green);background:#fff;color:var(--green2);border-radius:.7rem;padding:.2rem .7rem;cursor:pointer}
.ow2:hover:not(:disabled){background:#e4efe7}.ow2.used{opacity:.3;border-style:dashed}
.ordA{margin:.6rem 0 .3rem;min-height:2.8rem;border:2px dashed var(--line);border-radius:.8rem;padding:.35rem .5rem;display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}
.ordA.right{border-color:var(--ok);background:var(--okbg)}.ordA.wrong{border-color:var(--bad);background:var(--badbg)}
.oa{font:inherit;font-weight:700;border:none;background:var(--soft);border-radius:.6rem;padding:.2rem .6rem;cursor:pointer}
.ph{color:var(--mute);font-style:italic;font-size:.9rem}
.pkb{display:flex;flex-wrap:wrap;gap:.4rem;margin:.5rem 0}
.pk{font:inherit;font-weight:800;font-size:1.05rem;width:2.8rem;height:2.6rem;border:2px solid #f0d6ad;background:#fff;border-radius:.7rem;cursor:pointer}
.pk.sel{border-color:var(--red);background:#f7e3de;color:var(--red)}.pk.right{background:var(--ok);border-color:var(--ok);color:#fff}.pk.wrong{background:var(--bad);border-color:var(--bad);color:#fff}
.mpanel p.mt{margin:.35rem 0;font-size:1rem;line-height:1.5}.mpanel p.mt b{color:var(--red);margin-right:.3rem}
.kg{font-weight:500;font-size:.9rem;margin-top:.2rem;color:var(--ink)}.kg u{color:var(--red)}
.fixb{font-size:.72rem;background:var(--gold);color:var(--ink);border-radius:.4rem;padding:0 .4rem;font-weight:800}
.lis{padding:.7rem 1rem;margin-bottom:.9rem;border:2px solid var(--green)}
.lrow{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center}.lrow .lt{font-weight:800;color:var(--green)}
.lrow audio{flex:1;min-width:15rem;height:2.6rem}
.script{margin-top:.6rem;font-family:"Source Serif 4",Georgia,serif;font-size:1.05rem;line-height:1.7;background:#fffdf4;border-left:5px solid var(--gold);padding:.5rem .8rem;border-radius:.5rem}
'''
s=s.replace('</style>',CSS+'</style>',1)
open('/home/user/ms-pu-classroom/bai/S8ktWAYL2PBzrZAmRQgcWe/index.html','w',encoding='utf-8').write(s)
print('ok')
