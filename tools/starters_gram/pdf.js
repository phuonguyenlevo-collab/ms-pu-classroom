const {chromium}=require('playwright');const fs=require('fs');const vm=require('vm');
const [,,lid,src,title,sub,fname]=process.argv;
const R='/home/user/ms-pu-classroom/bai/'+lid+'/';
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src+'/data.js','utf8'),ctx);
const D=ctx.window.SDATA;const {SEC,VOCAB,TOP}=D;const NOTES=D.NOTES||{},READ=D.READ||{},SCENE=D.SCENE||{};
const cp=e=>{const a=[...e].map(c=>c.codePointAt(0).toString(16));return (a.includes('200d')?a:a.filter(x=>x!=='fe0f')).join('-')};
const SVGS={table:'<svg viewBox="0 0 64 64"><rect x="4" y="18" width="56" height="8" rx="2" fill="#c98b4a" stroke="#562400" stroke-width="2.5"/><path d="M10 26v32M54 26v32" stroke="#562400" stroke-width="5" stroke-linecap="round"/></svg>',
boxf:'<svg viewBox="0 0 64 64"><path d="M6 30h52v28H6z" fill="#d9a066" stroke="#562400" stroke-width="2.5"/><path d="M6 30l-4-10h12l4 10M58 30l4-10H50l-4 10" fill="#c98b4a" stroke="#562400" stroke-width="2"/></svg>',
hand:'<svg viewBox="0 0 64 64"><path d="M6 40h34" stroke="#222" stroke-width="5" stroke-linecap="round"/><path d="M40 32l14 8-14 8z" fill="#222"/></svg>',
tick:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fff" stroke="#111" stroke-width="4"/><path d="M18 33l10 10 18-20" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/></svg>',
cross:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#fff" stroke="#111" stroke-width="4"/><path d="M21 21l22 22M43 21L21 43" stroke="#111" stroke-width="7" stroke-linecap="round"/></svg>',
rubber:'<svg viewBox="0 0 64 64"><rect x="8" y="20" width="48" height="24" rx="5" fill="#ff8fc0" stroke="#562400" stroke-width="2.5"/></svg>'};
const pic=e=>{if(!e)return'';if(e.startsWith('svg:'))return `<span class="pi">${SVGS[e.slice(4)]||''}</span>`;const ch=e.split('|')[0];return `<img class="pi" src="img/${cp(ch)}.svg">`};
const pics=s=>/^svg:|\|/.test(s)?pic(s):[...s.matchAll(/(\p{Extended_Pictographic}(?:️)?(?:‍\p{Extended_Pictographic}(?:️)?)*)/gu)].map(m=>pic(m[1])).join('');
const mini=m=>{const L=typeof m==='string'?SCENE[m].items:m;return `<div class="ms">${L.map(([e,x,y,sc])=>`<span style="left:${x}%;top:${y}%;width:${(sc||1)*34}%">${pic(e)}</span>`).join('')}</div>`};
const scene=k=>{const S=SCENE[k];return `<div class="scene" style="background:${S.bg}">${S.items.map(([e,x,y,sc])=>`<span style="left:${x}%;top:${y}%;width:${(sc||1)*S.h*.56}%">${pic(e)}</span>`).join('')}</div>`};
const note=h=>h.replace(/\{\{(.+?)\}\}/g,'<b>$1</b>');
const blank=s=>s.replace(/_{3,}/g,'<span class="bl"></span>');
const shuffleW=w=>{const a=w.replace(/[^a-z]/gi,'').split('');let s=0;for(const c of w)s=(s*31+c.charCodeAt(0))%9973;for(let i=a.length-1;i>0;i--){s=(s*7919+17)%9973;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(a.join('')===w)a.reverse();return a};
const letter=i=>'ABCD'[i];
const total=SEC.reduce((n,s)=>n+s.qs.reduce((m,q)=>m+(q.it?q.it.length:1),0),0);
const ord=q=>{ // matching order same as web
 const sh=shuffleW(q.it.map((_,j)=>String.fromCharCode(65+j)).join('')+q.id).filter(c=>/[A-Z]/.test(c)&&c.charCodeAt(0)-65<q.it.length).map(c=>c.charCodeAt(0)-65);return sh};
SEC.forEach(s=>s.qs.forEach((q,i)=>{q.id=s.id+(i+1)}));
function head(kind){return `<div class="hd"><div class="logo"><b>Pu</b><i>Ms.Uyên</i></div><div class="ht"><div class="brand">Ms.Uyên <i>(Pu)</i> Classroom</div><div class="tag">STARTERS · GRAMMAR · ${sub}</div><div class="tt">${title}</div><div class="ts">${kind==='key'?'Đáp án chi tiết · giải thích từng câu':'Học sinh làm bài · '+total+' câu'}</div></div><div class="sc">${kind==='key'?'<div class="sl">ANSWER KEY</div><div class="big">✔</div><div class="kb">ĐÁP ÁN CHI TIẾT</div>':'<div class="sl">SCORE</div><div class="big">/'+total+'</div>'}</div></div>
${kind==='key'?'':'<div class="nm"><span>Name: </span><span>Class: </span><span>Date: </span></div>'}`}
function qDE(q,n){const L=q.mini?`<div class="lp">${mini(q.mini)}</div>`:q.pic?`<div class="lp p">${pics(q.pic)}</div>`:'';
 let b='';
 if(q.t==='mc'){if(q.yn)b=`<div class="yn"><span>◯ ${q.o[0]==='✓'?'✓':'Yes'}</span><span>◯ ${q.o[1]==='✗'?'✗':'No'}</span></div>`;
  else b=`<div class="op ${q.o.length===3?'o3':q.o.length===2?'o2':''}">${q.o.map((o,i)=>`<span><b>${letter(i)}</b> ${o}</span>`).join('')}</div>`}
 else if(q.t==='txt')b=`<div class="ln"></div>`;
 else if(q.t==='spell')b=`<div class="lt">${shuffleW(q.w).map(l=>`<i>${l}</i>`).join('')}</div><div class="ln"></div>`;
 else if(q.t==='mt'){const o=ord(q);b=`<div class="mt"><div>${q.it.map((it,j)=>`<p><b>${j+1}</b> ${q.lp?pic(it[0]):it[0]} <span class="bx"></span></p>`).join('')}</div><div>${o.map((r,k)=>`<p><b>${String.fromCharCode(65+k)}</b> ${q.it[r][1]}</p>`).join('')}</div></div>`}
 const qt=q.t==='spell'?'':blank(q.q);
 return `<div class="q ${q.t}"><span class="n">${n}</span>${L}<div class="qb">${qt?`<div class="qt">${qt}</div>`:''}${b}</div></div>`}
function keyLine(q){if(q.t==='mc')return (q.yn?(q.o[q.a]==='yes'?'Yes':q.o[q.a]==='no'?'No':q.o[q.a]):letter(q.a)+'. '+q.o[q.a]);
 if(q.t==='txt')return q.a[0].replace(/^./,c=>c);if(q.t==='spell'||q.t==='dict')return q.w;
 if(q.t==='mt'){const o=ord(q);return q.it.map((it,j)=>`${j+1}–${String.fromCharCode(65+o.indexOf(j))}`).join(' · ')}return ''}
let de=head('de'),key=head('key');
// vocab page
const vocabT=`<h2 class="sec"><span>VOCAB</span> Key vocabulary · Từ vựng có hình</h2><div class="vg">${VOCAB.map(v=>`<div>${pic(v[4])}<b>${v[0]}</b><i>${v[2]}</i><span>${v[3]}</span></div>`).join('')}</div>`;
de+=vocabT;
let partNo=0;
SEC.forEach(s=>{if(s.id==='voc'&&false)return;partNo++;
 const nt=s.note?`<div class="note"><b>📌 Ghi nhớ</b>${note(NOTES[s.note])}</div>`:'';
 const hd=`<h2 class="sec"><span>PART ${partNo}</span> ${s.t}</h2>`;
 if(s.id==='dic'){de+=hd+`<p class="ld">Nghe cô đọc từ và câu ví dụ, viết lại từ cho đúng chính tả.</p><div class="dic">${s.qs.map((q,i)=>`<p><b>${i+1}</b> <span class="ln"></span></p>`).join('')}</div>`;
  key+=hd+`<ol class="kl">${s.qs.map(q=>`<li><b>${q.w}</b> <span class="x">– ${q.s}</span></li>`).join('')}</ol>`;return}
 let body='',shown={},kb='';
 if(s.qs.some(q=>q.rd)){const R=READ[s.qs[0].rd];body+=`<div class="rd"><div class="pas"><h3>${R.h}</h3>${R.text.replace(/\[\[(.+?)\|.+?\]\]/g,'$1')}</div><div>${s.qs.map((q,i)=>qDE(q,i+1)).join('')}</div></div>`}
 else s.qs.forEach((q,i)=>{if(q.h)body+=`<h3 class="sub">${q.h}</h3>`;if(q.scene&&!shown[q.scene]){shown[q.scene]=1;body+=`<div class="scw">${scene(q.scene)}</div>`}body+=qDE(q,i+1)});
 s.qs.forEach((q,i)=>{if(q.h)kb+=`<li class="kh">${q.h}</li>`;kb+=`<li value="${i+1}"><b>${keyLine(q)}</b> <span class="x">– ${q.x}</span>${q.t==='txt'&&q.a.length>1?`<span class="acc"> (chấp nhận: ${q.a.join(' / ')})</span>`:''}</li>`});
 const ld=/Bấm|Sửa lỗi|bên trái/.test(s.lead)?(s.id==='rd'?'Đọc đoạn văn rồi trả lời câu hỏi. Câu 6–10: khoanh Yes hoặc No.':s.id==='spl'?'Nhìn hình và các chữ cái bị xáo trộn, viết lại từ cho đúng.':s.id==='voc'?'Nhìn hình, chọn đáp án đúng.':''):s.lead;
 de+=hd+(ld?`<p class="ld">${ld}</p>`:'')+nt+body;
 key+=hd+`<ol class="kl">${kb}</ol>`;
});
const css=fs.readFileSync('/home/user/build/pdf.css','utf8');
const page=b=>`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wm">Ms.Uyên (Pu)</div>${b}</body></html>`;
fs.writeFileSync(R+'_de.html',page(de));fs.writeFileSync(R+'_key.html',page(key));
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const foot=`<div style="font:9px 'Be Vietnam Pro';width:100%;padding:0 14mm;display:flex;justify-content:space-between"><span>✦ <b>Ms.Uyên (Pu) Classroom</b> · Starters Grammar · ${title}</span><span>Trang <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`;
for(const [k,suf] of [['_de.html','_DE'],['_key.html','_KEY']]){await p.goto('file://'+R+k);await p.waitForTimeout(800);
 await p.pdf({path:R+fname+suf+'.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:foot,margin:{top:'12mm',bottom:'14mm',left:'12mm',right:'12mm'}})}
await b.close();fs.unlinkSync(R+'_de.html');fs.unlinkSync(R+'_key.html');console.log('pdf ok')})();
