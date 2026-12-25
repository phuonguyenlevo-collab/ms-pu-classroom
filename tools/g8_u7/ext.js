/* ================= PHẦN HỌC: từ vựng có hình · word form · ngữ pháp · phát âm ================= */
const sayBtn=t=>`<button class="spk" data-say="${esc(t)}" title="Nghe">🔊</button>`;
let vRadio=null;
function rLearn(s){const i=SECS.indexOf(s);
  let h=`<div class="card sech"><span class="tg">${s.tag}</span><h1>${esc(s.title)}</h1><div class="ctl">${i>0?`<button class="btn" data-x="go" data-d="-1">◀ ${SECS[i-1].tag}</button>`:''}<button class="btn pri" data-x="go" data-d="1">${SECS[i+1].tag} ▶</button></div></div>`;
  if(s.learn==='vocab'){
    h+=`<div class="card lbar"><button class="btn gr pri" data-lv="radio" data-g="-1">${vRadio==='all'?'⏹ Dừng Radio':'📻 Radio cả bài'}</button><button class="btn${S.hideM?' pri':''}" data-lv="hm">${S.hideM?'👁 Hiện nghĩa':'🙈 Che nghĩa'}</button><button class="btn${S.hideW?' pri':''}" data-lv="hw">${S.hideW?'👁 Hiện từ':'🙈 Che từ tiếng Anh'}</button><span class="lnote">Bấm thẻ để nghe · đang che thì bấm thẻ để mở</span></div>`;
    LEARN.vocab.forEach((g,gi)=>{h+=`<div class="vgrp"><h2>${g.ic} ${esc(g.en)} <small>${esc(g.vi)}</small> <button class="btn sm gr" data-lv="radio" data-g="${gi}">${vRadio===gi?'⏹ Dừng':'📻 Radio'}</button></h2><div class="vcards">${g.rows.map((r,ri)=>{const id=`vc-${gi}-${ri}`,op=OPENV[id];
      return `<div class="vcard${S.hideM&&!op?' hm':''}${S.hideW&&!op?' hw':''}" id="${id}" data-vc="${id}" data-w="${esc(r.w)}"><img src="img/${r.em}.svg" alt=""><div class="vt"><div class="w"><b>${esc(r.w)}</b> <span class="pos">${esc(r.pos)}</span></div><div class="ipa">${esc(r.ipa)}</div><div class="m">${esc(r.m)}</div><div class="ex">${esc(r.ex)} <button class="spk" data-say="${esc(r.ex)}">🔊</button></div></div></div>`}).join('')}</div></div>`})}
  else if(s.learn==='wf'){
    const WM=LEARN.wfm||{};const cell=(c,j)=>c==='—'?'<span class="dash">—</span>':c.split('<br>').map(p=>p.split(/ · | ≠ /).map(x=>{const w=x.replace(/\(.*?\)/,'').trim();const note=(x.match(/\(.*?\)/)||[''])[0];const m=WM[w+'|'+j]||WM[w]||'';const on=S.wfAllM||OPENV['m'+w+'|'+j];return `<span class="wfi"><button class="wfw" data-say="${esc(w)}" data-wm="${esc(w+'|'+j)}">${esc(w)}</button>${m?`<span class="wm${on?' on':''}">${esc(m)}</span>`:''}</span>${note&&!m?`<small>${esc(note)}</small>`:''}`}).join(c.includes('≠')?' <b class="neq">≠</b> ':' ')).join('<br>');
    h+=`<div class="card lbar"><span class="lnote">Bấm từ để nghe + xem nghĩa · 🙈 che một cột để kiểm tra bài cũ</span><button class="btn sm${S.wfAllM?' pri':''}" data-lv="wfm">🇻🇳 ${S.wfAllM?'Ẩn':'Hiện'} nghĩa tất cả</button>${['Noun','Verb','Adjective','Adverb'].map((c,j)=>`<button class="btn sm${S.wfHide===j?' pri':''}" data-lv="wfh" data-j="${j}">🙈 ${c}</button>`).join('')}<a class="btn pri" href="../bat-coc/?b=g8u7" style="text-decoration:none">👻 Play: Word Form Kidnappers</a></div>
<div class="card wfbox"><table class="wft"><tr><th>Noun</th><th>Verb</th><th>Adjective</th><th>Adverb</th><th>Nghĩa</th></tr>${LEARN.wf.map((r,ri)=>`<tr>${r.slice(0,4).map((c,j)=>`<td class="${S.wfHide===j&&!OPENV['wf'+ri+'-'+j]?'cov':''}" data-wfc="${ri}-${j}">${cell(c,j)}</td>`).join('')}<td class="vn">${esc(r[4])}</td></tr>`).join('')}</table></div>`}
  else if(s.learn==='gram'){const G=LEARN.gram;
    h+=`<div class="card gform"><div class="f">${G.core[0].replace('Independent clause','<span class="icl">Independent clause</span>').replace('Dependent clause','<span class="dcl">Dependent clause</span>')}</div><div class="s">${G.core[1]}</div><div class="ex"><span class="icl">${esc(G.core[2][0][0])}</span> <span class="dcl">${esc(G.core[2][0][1])}</span> ${sayBtn(G.core[2][0][0]+' '+G.core[2][0][1])}</div></div>
<div class="grows">${G.rows.map(r=>`<div class="card grow"><div class="gl">${r[0]}</div><div class="gs">${r[1]}</div><div class="ge">${r[2]} ${sayBtn(plain(r[2]))}</div><div class="gn2">💡 ${r[3]}</div></div>`).join('')}</div>
<div class="card gnotes"><h3>📌 Ghi nhớ nhanh</h3>${G.notes.map(n=>`<div>✔ ${n.replace(/<i>(.*?)<\/i>/g,(m,x)=>`<i>${x}</i> ${sayBtn(plain(x))}`)}</div>`).join('')}<div>✔ ${G.rel.replace(/<i>(.*?)<\/i>/g,(m,x)=>`<i>${x}</i> ${sayBtn(plain(x))}`)}</div></div>`}
  else if(s.learn==='pron'){const P=LEARN.pron;
    h+=`<div class="prc">${['bl','kl'].map(k=>`<div class="card pcard"><h2>${P[k][0]}</h2><p>${P[k][1]}</p><div class="pw">${P[k][2].map(w=>`<button class="wfw big" data-say="${esc(w)}">${esc(w).replace(k==='bl'?/bl/:/cl/,m=>`<b>${m}</b>`)}</button>`).join('')}</div></div>`).join('')}</div>
<div class="card pcard"><h2>👂 Nghe & phân biệt</h2><div class="pw">${P.pairs.map(([a,b])=>`<span class="pair"><button class="wfw big" data-say="${a}">${a}</button> – <button class="wfw big" data-say="${b}">${b}</button></span>`).join('')}</div></div>`}
  return h}
const OPENV={};
async function vocabRadio(gi){const groups=gi<0?LEARN.vocab.map((g,i)=>i):[gi];vRadio=gi<0?'all':gi;renderKeep();const me=vRadio;
  for(const g of groups){for(let r=0;r<LEARN.vocab[g].rows.length;r++){if(vRadio!==me)return;const el=$(`#vc-${g}-${r}`);if(el){el.classList.add('play');el.scrollIntoView({block:'center',behavior:'smooth'})}
    const w=LEARN.vocab[g].rows[r].w;await speak(w);await new Promise(x=>setTimeout(x,600));if(vRadio!==me)return;await speak(w);await new Promise(x=>setTimeout(x,750));if(el)el.classList.remove('play')}}
  if(vRadio===me){vRadio=null;renderKeep()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(b){const k=b.dataset.lv;
    if(k==='radio'){const g=+b.dataset.g;if(vRadio!==null&&(vRadio===g||(g<0&&vRadio==='all'))){vRadio=null;try{speechSynthesis.cancel()}catch(x){}renderKeep()}else vocabRadio(g);return}
    if(k==='hm'){S.hideM=!S.hideM;for(const x in OPENV)delete OPENV[x]}if(k==='hw'){S.hideW=!S.hideW;for(const x in OPENV)delete OPENV[x]}
    if(k==='wfm'){S.wfAllM=!S.wfAllM;for(const x in OPENV)if(x[0]==='m')delete OPENV[x]}
    if(k==='wfh'){const j=+b.dataset.j;S.wfHide=S.wfHide===j?-1:j;for(const x in OPENV)delete OPENV[x]}
    save();renderKeep();return}
  const c=e.target.closest('[data-vc]');if(c&&!e.target.closest('.spk')){const id=c.dataset.vc;if((S.hideM||S.hideW)&&!OPENV[id]){OPENV[id]=1;c.classList.remove('hm','hw');sfx('flip')}speak(c.dataset.w);return}
  const wm=e.target.closest('[data-wm]');if(wm&&!wm.closest('.cov')){const k='m'+wm.dataset.wm,el=wm.parentNode.querySelector('.wm');if(el){OPENV[k]=!OPENV[k];el.classList.toggle('on',S.wfAllM||!!OPENV[k])}}
  const w=e.target.closest('[data-wfc]');if(w&&w.classList.contains('cov')){OPENV['wf'+w.dataset.wfc]=1;w.classList.remove('cov');sfx('flip')}});

/* ================= NGHE: audio gốc của sách ================= */
function lisHTML(s){const sh=!!(S.scriptOn||{})[s.id];const rt=S.rate||1;
  return `<div class="card lis"><div class="lrow"><span class="lt">🎧 Audio</span><audio id="au" controls preload="metadata" src="${s.audio}"></audio>
<button class="btn sm" data-au="back">⏪ 5s</button>${[0.75,0.9,1,1.15].map(v=>`<button class="btn sm${rt===v?' pri':''}" data-au="rate" data-v="${v}">${v}×</button>`).join('')}<button class="btn sm gr${sh?' pri':''}" data-au="script">📜 ${sh?'Ẩn':'Hiện'} script (GV)</button></div>${sh?`<div class="script">${esc(s.script)}</div>`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-au]');if(!b)return;const au=$('#au');const k=b.dataset.au;
  if(k==='back'&&au){au.currentTime=Math.max(0,au.currentTime-5)}
  else if(k==='rate'){S.rate=+b.dataset.v;if(au)au.playbackRate=S.rate;save();const t=au?au.currentTime:0,p=au&&!au.paused;renderKeep();const a2=$('#au');if(a2){a2.currentTime=t;a2.playbackRate=S.rate;if(p)a2.play()}}
  else if(k==='script'){S.scriptOn=S.scriptOn||{};S.scriptOn[S.sec]=!S.scriptOn[S.sec];save();const t=au?au.currentTime:0,p=au&&!au.paused;renderKeep();const a2=$('#au');if(a2){a2.currentTime=t;a2.playbackRate=S.rate||1;if(p)a2.play()}}});

/* ================= NHỚ TIẾN ĐỘ theo lớp: vị trí cuộn từng phần ================= */
let scT=null;addEventListener('scroll',()=>{clearTimeout(scT);scT=setTimeout(()=>{if(S.view!=='fix')return;S.scr=S.scr||{};S.scr[S.sec]=Math.round(scrollY);S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},500)},{passive:true});
window.PU_ENDLESSON=()=>{try{localStorage.removeItem(KEY)}catch(e){}};
try{const c=document.getElementById('clsn');if(c)c.textContent=(MODE==='group'?'Lớp: ':'HS: ')+CLS}catch(e){}
