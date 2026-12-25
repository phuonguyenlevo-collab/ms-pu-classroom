/* Ôn tập HK1 test 1+2 – Ms.Uyên (Pu) Classroom */
(function(){
const D=window.PUD, G=D.groups, KEY='pu_hk1_t12_v1', PAGE=10, DEF='Cục Dàng';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L='ABCDEF';
const blank=()=>({ans:{},gi:0,si:0,pg:{},size:150,mute:false,mode:'group',name:'',roster:[],bag:[],cur:-1,last:-1,tm:{},voice:'',rate:.9});
let S=blank();
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const shown={}, peek={};   // nghĩa đang hiện (chỉ trong phiên)
let localAudio={};

/* ===== từ điển ===== */
const DICT={},FORM={};
const nk=s=>s.toLowerCase().replace(/’/g,"'");
D.vocab.split('\n').forEach(l=>{const p=l.split('|');if(p.length<3)return;DICT[p[0]]={m:p[1],ipa:p[2],pos:p[4]||''};[p[0],...(p[3]?p[3].split(','):[])].forEach(x=>{if(!FORM[nk(x)])FORM[nk(x)]=p[0]})});
const lookup=t=>{const k=nk(t);return FORM[k]||FORM[k.replace(/'s$/,'')]||null};
function tokens(text){
  const m=[...text.matchAll(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)],out=[];
  for(let i=0;i<m.length;i++){let hit=null;
    for(let n=3;n>=1&&!hit;n--){if(i+n>m.length)continue;const a=m[i].index,b=m[i+n-1].index+m[i+n-1][0].length,k=lookup(text.slice(a,b));if(k)hit={a,b,k,n}}
    if(hit){out.push(hit);i+=hit.n-1}}
  return out;
}
function wordify(text){
  text=String(text).replace(/\[|\]/g,'');let r='',p=0;
  for(const t of tokens(text)){r+=esc(text.slice(p,t.a))+`<span class="w" data-w="${esc(t.k)}">${esc(text.slice(t.a,t.b))}</span>`;p=t.b}
  return (r+esc(text.slice(p)));
}
const keysOf=text=>[...new Set(tokens(String(text).replace(/[\[\]]/g,'')).map(t=>t.k))];

/* ===== âm thanh ===== */
let AC;
function tone(f,d=.15,when=0,type='sine',v=.16){if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const OWN={ok(){[784,988,1318,1568].forEach((f,i)=>tone(f,.22,i*.08,'triangle'));tone(2093,.3,.34,'sine',.08)},
 no(){tone(300,.2,0,'sawtooth',.1);tone(220,.3,.16,'sawtooth',.1);tone(160,.4,.34,'sawtooth',.1)},
 pick(){tone(660,.07);tone(990,.09,.07)},tap(){tone(520,.05)},
 end(){for(let i=0;i<6;i++)tone(i%2?740:988,.22,i*.25,'square',.1)},
 win(){[392,392,392,330,392,392,392,330,392,494,330,349,392].forEach((f,i)=>tone(f,.16,i*.17,'triangle'))}};
function sfx(k){if(S.mute)return;try{if(window.PU&&typeof PU.sfx==='function')return PU.sfx(k)}catch(e){}(OWN[k]||OWN.tap)()}
let voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
function bestVoice(alt){
  const pref=[/google uk english female/i,/google uk english male/i,/serena|kate|martha|daniel|oliver|libby|sonia|ryan|hazel|susan|george/i,/en[-_]GB/i];
  if(S.voice){const v=voices.find(v=>v.name===S.voice);if(v&&!alt)return v}
  for(const r of pref){const f=voices.filter(v=>r.test(v.name)||r.test(v.lang));if(f.length)return alt&&f[1]?f[1]:f[0]}
  return voices[alt?1:0]||null;
}
function say(text,rate,alt,pitch){try{const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=rate||S.rate;if(pitch)u.pitch=pitch;const v=bestVoice(alt);if(v)u.voice=v;speechSynthesis.speak(u);return u}catch(e){}}
function stopSay(){try{speechSynthesis.cancel()}catch(e){}}
function sayNow(t,r){stopSay();say(t,r)}
function playScript(id){stopSay();(D.scripts[id]||[]).forEach(([who,line])=>say(line,S.rate-.05,who==='B',who==='A'?1.08:who==='B'?.85:1))}
function party(){for(let i=0;i<36;i++){const e=document.createElement('div');e.className='confetti';e.textContent=['🌼','🧧','✨','🌼','🧧','⭐'][i%6];e.style.left=Math.random()*100+'vw';e.style.animationDelay=Math.random()*.9+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),4200)}}
function toast(msg,cls){$$('.toast').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast '+(cls||'');t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}

/* ===== lớp học ===== */
const students=()=>S.roster;
const curName=()=>{if(S.mode==='solo')return S.name||DEF;const s=S.roster[S.cur];return s?s.n:''};
const who=()=>curName()||'cả lớp';
const OKS=['Dữ vậy chòi {n}!','{n} số 1!','Quá đỉnh {n}!','Quá là vuýp {n} ơi!','Dữ z shaoooo {n}!','Ê ê ê, {n} đỉnh quá!','Số một luôn {n} ơi!'];
const NOS=['Rồi xong :))) {n} ơi','Huhuhu {n} ơi, xem lại nha','Ê ê ê {n}, hụt rồi!','Nào nào nào {n}, thử lại nha'];
function praise(ok){const a=ok?OKS:NOS;toast(a[Math.floor(Math.random()*a.length)].replace('{n}',who()),ok?'ok':'no')}
function pickNext(){
  const ok=i=>S.roster[i]&&!S.roster[i].abs;
  S.bag=(S.bag||[]).filter(ok);
  if(!S.bag.length){const all=S.roster.map((_,i)=>i).filter(ok);for(let i=all.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
    if(all.length>1&&all[0]===S.last){all.push(all.shift())}S.bag=all}
  return S.bag.length?S.bag.shift():-1;
}
function callRandom(){
  if(S.mode==='solo'){toast('Đang ở chế độ 1 học sinh: '+(S.name||DEF));return}
  if(!S.roster.filter(s=>!s.abs).length){toast('Chưa có danh sách lớp – bấm “Điểm & DS lớp” để thêm');openRoster();return}
  const i=pickNext();if(i<0)return;S.cur=i;S.last=i;save();showCall(S.roster[i].n);renderTools();
}
function showCall(name){
  const d=document.createElement('div');d.className='call '+(Math.random()<.5?'fall':'pop');d.innerHTML=`<div>${esc(name)}</div>`;document.body.appendChild(d);sfx('pick');
  setTimeout(()=>{d.remove()},1700+Math.random()*300);
}
function addPts(d){const s=S.roster[S.cur];if(!s)return;s.p=(s.p||0)+d;save();renderTools();sfx(d>0?'ok':'no');toast((d>0?'+1 điểm cho ':'−1 điểm của ')+s.n+' → '+s.p,d>0?'ok':'no')}
function modal(html){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="box">${html}</div>`;m.onclick=e=>{if(e.target===m)m.remove()};$('#modals').appendChild(m);return m}
function openRoster(){
  const m=modal('');const box=m.firstChild;let rank=false;
  const draw=()=>{
    const rows=S.roster.map((s,i)=>({s,i}));if(rank)rows.sort((a,b)=>(b.s.p||0)-(a.s.p||0));
    box.innerHTML=`<h3 class="xmas">📋 Điểm & Danh sách lớp</h3>
    <div class="row" style="margin-bottom:8px"><button class="btn ${S.mode==='group'?'':'ghost'}" data-m="group">👥 Lớp đông</button><button class="btn ${S.mode==='solo'?'':'ghost'}" data-m="solo">🧒 1 học sinh</button><span class="sp"></span><button class="btn gold" id="rk">${rank?'↕ Theo DS':'🏆 Xếp hạng'}</button></div>
    ${S.mode==='solo'?`<p>Tên học sinh: <input class="t" id="solo" value="${esc(S.name)}" placeholder="${DEF}" style="max-width:300px"></p>`:`
    <div>${rows.map(({s,i})=>`<div class="stu ${s.abs?'abs':''}"><input value="${esc(s.n)}" data-n="${i}"><button class="mini" data-d="${i}">−</button><span class="pts">${s.p||0}</span><button class="mini" data-u="${i}">+</button><span><label><input type="checkbox" data-a="${i}" ${s.abs?'checked':''}> vắng</label> <button class="mini" data-x="${i}">🗑</button></span></div>`).join('')||'<p style="color:var(--mut)">Chưa có học sinh. Thêm bên dưới nha.</p>'}</div>
    <div class="row" style="margin-top:8px"><input class="t" id="nn" placeholder="Tên học sinh mới…" style="max-width:300px"><button class="btn" id="add">＋ Thêm</button><button class="btn ghost" id="paste">📝 Dán nhiều tên</button><button class="btn ghost" id="zero">⟲ Xoá điểm</button></div>`}
    <div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`;
    box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;save();draw();renderTools()});
    const solo=box.querySelector('#solo');if(solo)solo.oninput=()=>{S.name=solo.value;save();renderTools()};
    box.querySelector('#rk').onclick=()=>{rank=!rank;draw()};
    box.querySelectorAll('[data-n]').forEach(i=>i.onchange=()=>{S.roster[+i.dataset.n].n=i.value;save();renderTools()});
    box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.roster[+b.dataset.d].p=(S.roster[+b.dataset.d].p||0)-1;save();draw();sfx('no')});
    box.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{S.roster[+b.dataset.u].p=(S.roster[+b.dataset.u].p||0)+1;save();draw();sfx('ok')});
    box.querySelectorAll('[data-a]').forEach(c=>c.onchange=()=>{S.roster[+c.dataset.a].abs=c.checked;S.bag=[];save();draw()});
    box.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.roster.splice(+b.dataset.x,1);S.cur=-1;S.bag=[];S.last=-1;save();draw();renderTools()});
    const add=box.querySelector('#add');if(add){const go=()=>{const v=box.querySelector('#nn').value.trim();if(!v)return;S.roster.push({n:v,p:0});S.bag=[];save();draw();renderTools();box.querySelector('#nn').focus()};add.onclick=go;box.querySelector('#nn').onkeydown=e=>{if(e.key==='Enter')go()};
      box.querySelector('#paste').onclick=()=>{const t=prompt('Dán danh sách (mỗi dòng 1 tên):');if(!t)return;t.split('\n').map(x=>x.trim()).filter(Boolean).forEach(n=>S.roster.push({n,p:0}));S.bag=[];save();draw();renderTools()};
      box.querySelector('#zero').onclick=()=>{if(confirm('Xoá hết điểm của cả lớp?')){S.roster.forEach(s=>s.p=0);save();draw()}}}
    box.querySelector('#cl').onclick=()=>m.remove();
  };draw();
}
function openPick(){
  if(S.mode==='solo'){openRoster();return}
  const m=modal(`<h3 class="xmas">👆 Chọn học sinh</h3><div class="row" id="pl">${S.roster.map((s,i)=>`<button class="tile" data-i="${i}" ${s.abs?'disabled':''}>${esc(s.n)}</button>`).join('')||'Chưa có danh sách.'}</div><div class="row" style="margin-top:12px"><button class="btn ghost" id="op">📋 Mở DS lớp</button><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`);
  m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{S.cur=+b.dataset.i;save();renderTools();m.remove();sfx('pick');toast('Mời '+S.roster[S.cur].n+' trả lời nhé!')});
  m.querySelector('#cl').onclick=()=>m.remove();m.querySelector('#op').onclick=()=>{m.remove();openRoster()};
}

/* ===== tính điểm ===== */
const qid=(g,si,q)=>g.id+'.'+si+'.'+q.n;
const grp=()=>G[S.gi]||G[0];
const secs=(g)=>g.sections;
function stats(){let d=0,t=0,a=0;G.forEach(g=>g.sections.forEach((s,si)=>s.qs.forEach(q=>{t++;const r=S.ans[qid(g,si,q)];if(r){a++;if(r.ok)d++}})));return{dung:d,tong:t,chua:t-a}}
window.PU_GETSCORE=()=>{const s=stats();const lop=S.mode==='group'&&S.roster.length?Object.fromEntries(S.roster.map(x=>[x.n,x.p||0])):null;return{dung:s.dung,tong:s.tong,chua:s.chua,lop}};
function secStat(g,si){const s=g.sections[si];let d=0,a=0;s.qs.forEach(q=>{const r=S.ans[qid(g,si,q)];if(r){a++;if(r.ok)d++}});return{d,a,t:s.qs.length}}

/* ===== đồng hồ test ===== */
let tick=null;
const tmk=()=>{const g=grp();return S.tm[g.id]||(S.tm[g.id]={left:g.minutes*60,run:false})};
const fmt=s=>{const a=Math.abs(s);return (s<0?'+':'')+String(Math.floor(a/60)).padStart(2,'0')+':'+String(a%60).padStart(2,'0')};
function startTick(){if(tick)return;tick=setInterval(()=>{let any=false;G.forEach(g=>{const t=S.tm[g.id];if(t&&t.run){t.left--;any=true;
    if(t.left===300||t.left===0||(t.left<0&&t.left%300===0)){sfx('end');if(g===grp())toast(t.left===300?'⏰ Còn 5 phút!':t.left===0?'⏰ HẾT GIỜ! (vẫn làm tiếp được)':'⏰ Đã lố '+(-t.left/60)+' phút!','no')}}});
  if(any){save();drawTimer()}},1000)}
function drawTimer(){const el=$('#timer');if(!el)return;const g=grp();if(!g.test){el.hidden=true;return}el.hidden=false;const t=tmk();
  el.className='timer'+(t.left<0?' over':t.left<=300?' warn':'');
  el.innerHTML=`⏱ <b>${fmt(t.left)}</b><button data-t="go">${t.run?'⏸':'▶'}</button><button data-t="m">−5</button><button data-t="p">+5</button><button data-t="r">↺</button>`;
  el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;if(k==='go'){t.run=!t.run;if(t.run)sfx('tap')}else if(k==='m')t.left-=300;else if(k==='p')t.left+=300;else{t.left=g.minutes*60;t.run=false}save();drawTimer()})}

/* ===== thanh công cụ ===== */
function applySize(){document.documentElement.style.fontSize=(24*S.size/150)+'px'}
function renderTools(){
  const c=curName();
  $('#tools').innerHTML=`<span id="timer" class="timer" hidden></span>
  <span class="cur" id="curbox">👤 ${esc(c||'chưa chọn')}${S.mode==='group'&&S.cur>=0?`<button class="m" data-p="-1">−</button><button class="p" data-p="1">+1</button>`:''}</span>
  <button class="tbtn gold" id="rnd">🎲 Gọi tên</button><button class="tbtn" id="pk">👆 Chọn HS</button><button class="tbtn" id="ro">📋 Điểm & DS lớp</button>
  <button class="tbtn" id="am">A−</button><span class="tbtn" id="pc">${S.size}%</span><button class="tbtn" id="ap">A+</button>
  <button class="tbtn" id="vo" title="Chọn giọng đọc">🗣</button><button class="tbtn" id="mu">${S.mute?'🔕':'🔔'}</button><button class="tbtn" id="ky">🔑 Key</button>`;
  $$('[data-p]').forEach(b=>b.onclick=()=>addPts(+b.dataset.p));
  $('#rnd').onclick=callRandom;$('#pk').onclick=openPick;$('#ro').onclick=openRoster;
  $('#am').onclick=()=>{S.size=Math.max(100,S.size-10);applySize();save();$('#pc').textContent=S.size+'%'};
  $('#ap').onclick=()=>{S.size=Math.min(210,S.size+10);applySize();save();$('#pc').textContent=S.size+'%'};
  $('#mu').onclick=()=>{S.mute=!S.mute;save();stopSay();renderTools()};
  $('#ky').onclick=openKey;$('#vo').onclick=openVoice;
  drawTimer();
}
function openVoice(){
  loadVoices();
  const m=modal(`<h3 class="xmas">🗣 Giọng đọc</h3><p>Máy đọc dùng giọng có sẵn của thiết bị. Chọn giọng Anh–Anh (UK) nghe giống người nhất.</p>
  <p><select id="vs" style="font:inherit;padding:6px;width:100%">${['<option value="">Tự động (ưu tiên UK)</option>',...voices.map(v=>`<option ${S.voice===v.name?'selected':''} value="${esc(v.name)}">${esc(v.name)} (${esc(v.lang)})</option>`)].join('')}</select></p>
  <p>Tốc độ: <select id="rs" style="font:inherit;padding:4px">${[.7,.8,.9,1].map(r=>`<option ${S.rate===r?'selected':''} value="${r}">${r}×</option>`).join('')}</select></p>
  <div class="row"><button class="btn" id="try">🔊 Nghe thử</button><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`);
  m.querySelector('#vs').onchange=e=>{S.voice=e.target.value;save()};m.querySelector('#rs').onchange=e=>{S.rate=+e.target.value;save()};
  m.querySelector('#try').onclick=()=>sayNow('Ha Long Bay is a famous natural wonder in Viet Nam.');m.querySelector('#cl').onclick=()=>m.remove();
}
function openKey(){
  const g=grp();let h=`<h3 class="xmas">🔑 Key chi tiết – ${esc(g.name)}</h3>`;
  g.sections.forEach((s,si)=>{if(!s.qs.length)return;h+=`<h4 style="color:var(--green2);margin:10px 0 4px">${s.icon} ${esc(s.name)}</h4>`;
    s.qs.forEach(q=>{h+=`<div style="border-bottom:1px solid var(--line);padding:3px 0"><b>${q.n}.</b> <span style="color:var(--ok);font-weight:700">${esc(ansText(q))}</span><div style="color:var(--mut)">${esc(q.ex||'')}</div></div>`})});
  const m=modal(h+`<div class="row" style="margin-top:10px"><button class="btn ghost" onclick="window.print()">🖨 In key</button><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`);m.querySelector('#cl').onclick=()=>m.remove();
}

/* ===== tên đáp án ===== */
const plain=s=>String(s).replace(/[\[\]]/g,'');
function ansText(q){
  if(q.t==='mc')return (q.o.length>2?L[q.a]+'. ':'')+plain(q.o[q.a]);
  if(q.t==='err')return `${L[q.a]} (“${q.wrong}”) → ${q.fix.join(' / ')}`;
  if(q.t==='order')return q.acc[0];
  return (q.pre?q.pre+' ':'')+q.acc.slice(0,3).join(' / ');
}
const norm=s=>nk(s).replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim();

/* ===== tab ===== */
function renderTabs(){
  $('#groups').innerHTML=G.map((g,i)=>`<button class="gtab ${i===S.gi?'on':''}" data-g="${i}">${g.icon} ${esc(g.name)} <small style="display:inline">${g.total} câu</small></button>`).join('');
  $$('[data-g]').forEach(b=>b.onclick=()=>{S.gi=+b.dataset.g;S.si=0;save();stopSay();renderTabs();renderTools();renderMain()});
  const g=grp();if(S.si>=g.sections.length)S.si=0;
  $('#secs').innerHTML=g.sections.map((s,si)=>{const st=secStat(g,si);return `<button class="stab ${si===S.si?'on':''} ${st.t&&st.a===st.t?'full':''}" data-s="${si}">${s.icon} ${esc(s.name)}${s.qs.length?`<b>${st.d}/${st.t}</b>`:''}</button>`}).join('');
  $$('[data-s]').forEach(b=>b.onclick=()=>{S.si=+b.dataset.s;save();stopSay();renderTabs();renderMain();window.scrollTo(0,0)});
}

/* ===== màn hình chính ===== */
function optMean(q,j){
  if(q.ov)return q.ov[j];
  if(q.o.length===2&&q.o[0]==='True')return j===0?'Đúng':'Sai';
  const ks=keysOf(q.o[j]);return ks.length?ks.map(k=>`${k}: ${DICT[k].m}`).join(' · '):'(chưa có nghĩa sẵn)';
}
function renderMain(){
  const g=grp(),s=g.sections[S.si],si=S.si;
  if(s.kind==='cards')return renderCards(s);
  if(s.kind==='wf')return renderWF(s);
  const st=secStat(g,si),pg=s.qs.length>PAGE?(S.pg[g.id+si]||0):-1;
  const list=pg>=0?s.qs.slice(pg*PAGE,pg*PAGE+PAGE):s.qs;
  let head=`<div class="sechead"><h2 class="xmas">${s.icon} ${esc(s.name)}</h2><span class="chip">Đúng ${st.d}/${st.t}</span>
    <button class="btn gold" id="chkAll">✔ Check cả phần</button><button class="btn ghost" id="meanAll">👁 Hiện nghĩa cả phần</button><button class="btn ghost" id="keyAll">🔑 Key phần</button><button class="btn red" id="redo">↺ Làm lại phần này</button></div><div class="instr">${esc(s.instr||'')}</div>`;
  if(pg>=0){const n=Math.ceil(s.qs.length/PAGE);head+=`<div class="pager">${Array.from({length:n},(_,i)=>`<button class="tile ${i===pg?'on':''}" data-pg="${i}">${i*PAGE+1}–${Math.min(s.qs.length,i*PAGE+PAGE)}</button>`).join('')}</div>`}
  if(s.audio)head+=audioBar(s);
  const qs=list.map(q=>qHTML(g,si,s,q)).join('');
  if(s.passage){
    $('#main').innerHTML=`<div class="card">${head}<div class="rd"><div><div class="psg"><h3>${wordify(s.passage.title)}</h3>${s.passage.text.map(t=>`<p>${wordify(t)}</p>`).join('')}</div></div><div>${qs}</div></div></div>`;
  }else $('#main').innerHTML=`<div class="card">${head}${s.name.indexOf('Khu phố')>=0?tableL4():''}${qs}</div>`;
  wireSection(g,si,s,list);
}
function tableL4(){return `<div style="overflow-x:auto;margin-bottom:8px"><table class="wf"><tr><th></th><th>Type</th><th>River</th><th>Historic buildings</th><th>New buildings</th></tr><tr><td><b>Tom’s</b></td><td>city</td><td>river Tyne</td><td>The Castle, Theatre Royal, (17) the ______</td><td>Newcastle (18) ______</td></tr><tr><td><b>Ha’s</b></td><td>(16) ______</td><td></td><td>(19) an ______, an ancient well, a large communal house</td><td>(20) a ______</td></tr></table></div>`}
function audioBar(s){return `<div class="audiobar">🎧 <b>Bài nghe</b> <button class="btn" id="aPlay">▶ Máy đọc giọng người</button> <button class="btn ghost" id="aStop">⏹ Dừng</button> <button class="btn ghost" id="aScript">📜 Xem script</button><div style="margin-top:6px;font-size:.52rem">Có file ghi âm thật? Chọn file: <input type="file" accept="audio/*" id="aFile"> <span id="aBox"></span></div></div>`}
function qHTML(g,si,s,q){
  const id=qid(g,si,q),r=S.ans[id];
  const cls=r?(r.ok?'good':'no'):'';
  let h=`<div class="q ${cls}" id="q-${q.n}" data-n="${q.n}">`;
  const stemTxt=q.hideq?`<span class="qn">${q.n}</span>${q.aud?`<button class="btn" data-say="${esc(q.aud)}">🔊 Nghe</button>`:''} <span style="color:var(--mut)">${esc(q.q)}</span>`:`<span class="qn">${q.n}</span>${q.t==='mc'&&!q.q?'Chọn từ khác loại:':q.t==='err'?'':wordify(q.q||'')}${q.aud&&r?` <button class="mini" data-say="${esc(q.aud)}">🔊</button>`:''}`;
  if(q.sign)h+=`<div class="sign">${esc(q.sign)}</div>`;
  if(q.t==='mc'){
    h+=`<div class="stem">${stemTxt}</div><div class="opts">${q.o.map((o,j)=>{const c=r?(j===q.a?'good':j===r.v?'no':''):'';return `<div class="opt"><button class="a ${c}" data-j="${j}" ${r?'disabled':''}><b>${q.o.length>2?L[j]:(j?'F':'T')}</b><span>${esc(o).replace(/\[(.*?)\]/g,'<u>$1</u>')}</span></button><div class="mean" id="m-${q.n}-${j}">${shown[id]?esc(optMean(q,j)):''}</div></div>`}).join('')}</div>
    <div class="row" style="margin-top:6px"><button class="mini keybtn" data-mean="${q.n}">👁 Hiện nghĩa + nghe</button></div>`;
  }else if(q.t==='err'){
    let k=0;const html=q.s.split(/(\[.*?\])/).map(p=>p[0]==='['?`<span class="tile ${r&&r.v[0]===k?'sel':''}" data-p="${k}" style="margin:0 3px">${wordify(p.slice(1,-1))}<sub>${L[k++]}</sub></span>`:wordify(p)).join('');
    h+=`<div class="stem"><span class="qn">${q.n}</span>${html}</div><div class="row"><span>Sửa thành:</span><input class="t" data-inp placeholder="Gõ từ đúng…" autocomplete="off" autocapitalize="off" spellcheck="false" value="${r?esc(r.v[1]):''}" ${r?'disabled':''} style="max-width:260px"><button class="btn" data-chk>Check</button></div>`;
  }else if(q.t==='fill'){
    h+=`<div class="stem">${stemTxt}</div>${q.hint?`<div class="instr" style="margin:0 0 4px">💡 ${esc(q.hint)}</div>`:''}${q.pre?`<div style="margin-bottom:4px"><b>➜ ${wordify(q.pre)} …</b></div>`:''}<div class="row"><input class="t ${r?(r.ok?'good':'no'):''}" data-inp placeholder="${q.pre?'Gõ phần còn lại của câu…':'Gõ đáp án…'}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${r?esc(r.v):''}" ${r?'disabled':''}><button class="btn" data-chk ${r?'disabled':''}>Check</button></div>`;
  }else{
    h+=`<div class="stem"><span class="qn">${q.n}</span>Sắp xếp thành câu đúng</div><div class="row" data-line style="min-height:2em;border-bottom:2px dashed var(--line);margin-bottom:6px"></div><div class="row" data-pool></div><div class="row" style="margin-top:6px"><button class="btn" data-chk>Check</button><button class="btn ghost" data-clr>Xoá</button></div>`;
  }
  h+=`<div data-fb>${r?fbHTML(q,r):''}</div></div>`;
  return h;
}
function fbHTML(q,r){
  return `<div class="fb ${r.ok?'good':'no'}">${r.ok?'✅ Chính xác!':'❌ Chưa đúng. Đáp án: <u>'+esc(ansText(q))+'</u>'}<div class="ex">💬 ${esc(q.ex||'')}</div></div>`;
}
function wireSection(g,si,s,list){
  $('#chkAll').onclick=()=>{$$('.q [data-chk]').forEach(b=>{if(!b.disabled)b.click()});sfx('tap')};
  $('#redo').onclick=()=>{if(!confirm('Làm lại phần này? (xoá đáp án của phần)'))return;s.qs.forEach(q=>delete S.ans[qid(g,si,q)]);Object.keys(shown).forEach(k=>{if(k.startsWith(g.id+'.'+si+'.'))delete shown[k]});save();renderTabs();renderMain()};
  $('#keyAll').onclick=()=>{const m=modal(`<h3 class="xmas">🔑 ${esc(s.name)}</h3>${s.qs.map(q=>`<div style="border-bottom:1px solid var(--line);padding:3px 0"><b>${q.n}.</b> <span style="color:var(--ok);font-weight:700">${esc(ansText(q))}</span><div style="color:var(--mut)">${esc(q.ex||'')}</div></div>`).join('')}<div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`);m.querySelector('#cl').onclick=()=>m.remove()};
  $('#meanAll').onclick=()=>{list.filter(q=>q.t==='mc').forEach(q=>revealMean(g,si,q,false))};
  $$('[data-pg]').forEach(b=>b.onclick=()=>{S.pg[g.id+si]=+b.dataset.pg;save();renderMain();window.scrollTo(0,0)});
  if(s.audio){
    $('#aPlay').onclick=()=>{if(localAudio[s.audio]){const a=$('#aBox audio');if(a)a.play()}else playScript(s.audio)};
    $('#aStop').onclick=()=>{stopSay();const a=$('#aBox audio');if(a)a.pause()};
    $('#aScript').onclick=()=>{const m=modal(`<h3 class="xmas">📜 Script (cô xem để sửa bài)</h3>${(D.scripts[s.audio]||[]).map(([w,l])=>`<p><b>${w==='N'?'🔔':w+':'}</b> ${wordify(l)}</p>`).join('')}<p style="color:var(--mut)">Lưu ý: script do em soạn lại theo nội dung đề (chưa có file ghi âm gốc).</p><div class="row"><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`);m.querySelector('#cl').onclick=()=>m.remove()};
    const put=()=>{if(localAudio[s.audio])$('#aBox').innerHTML=`<audio controls src="${localAudio[s.audio]}"></audio>`};put();
    $('#aFile').onchange=e=>{const f=e.target.files[0];if(f){localAudio[s.audio]=URL.createObjectURL(f);put()}};
  }
  wireQs(g,si,list);
}
function wireQs(g,si,list){
  list.forEach(q=>{
    const el=$('#q-'+q.n);if(!el)return;const id=qid(g,si,q),done=S.ans[id];
    el.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>sayNow(b.dataset.say));
    if(q.aud&&q.autoplay)sayNow(q.aud);
    const mb=el.querySelector('[data-mean]');if(mb)mb.onclick=()=>revealMean(g,si,q,true);
    if(q.t==='mc')el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{if(S.ans[id])return;submit(g,si,q,+b.dataset.j,+b.dataset.j===q.a)});
    else if(q.t==='err'){
      let pick=done?done.v[0]:null;const inp=el.querySelector('[data-inp]');
      el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(S.ans[id])return;sfx('tap');pick=+b.dataset.p;el.querySelectorAll('[data-p]').forEach(z=>z.classList.toggle('sel',z===b))});
      const go=()=>{if(S.ans[id])return;if(pick===null||!inp.value.trim()){toast('Chọn phần sai (A–D) rồi gõ từ sửa nhé');return}submit(g,si,q,[pick,inp.value.trim()],pick===q.a&&q.fix.map(norm).includes(norm(inp.value)))};
      el.querySelector('[data-chk]').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
      if(done){const c=el.querySelector(`[data-p="${q.a}"]`);if(c)c.classList.add('sel')}
    }else if(q.t==='fill'){
      const inp=el.querySelector('[data-inp]');
      const go=()=>{if(S.ans[id])return;const v=inp.value.trim();if(!v){if(!el.dataset.nag){toast('Gõ đáp án trước nhé')}return}
        let gt=norm(v);const p=q.pre?norm(q.pre):'';if(p&&gt.startsWith(p+' '))gt=gt.slice(p.length+1);
        submit(g,si,q,v,q.acc.map(norm).includes(gt))};
      el.querySelector('[data-chk]').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
    }else{
      let seq=done?done.v.slice():[];
      const line=el.querySelector('[data-line]'),pool=el.querySelector('[data-pool]');
      const draw=()=>{line.innerHTML=seq.map((t,k)=>`<button class="tile" data-r="${k}">${esc(q.tiles[t])}</button>`).join('');
        pool.innerHTML=q.tiles.map((t,k)=>`<button class="tile" data-a="${k}" ${seq.includes(k)?'disabled':''}>${esc(t)}</button>`).join('');
        if(S.ans[id])return;
        pool.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{sfx('tap');seq.push(+b.dataset.a);draw()});
        line.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{seq.splice(+b.dataset.r,1);draw()})};
      draw();
      el.querySelector('[data-clr]').onclick=()=>{if(!S.ans[id]){seq=[];draw()}};
      el.querySelector('[data-chk]').onclick=()=>{if(S.ans[id])return;if(seq.length<q.tiles.length){toast('Xếp hết các mảnh nhé');return}submit(g,si,q,seq.slice(),q.acc.includes(seq.map(k=>q.tiles[k]).join(' ')))};
      if(done){el.querySelectorAll('button').forEach(b=>b.disabled=true)}
    }
  });
}
function revealMean(g,si,q,speak){
  const id=qid(g,si,q);shown[id]=1;
  q.o.forEach((o,j)=>{const el=$('#m-'+q.n+'-'+j);if(el)el.textContent=optMean(q,j)});
  if(speak){stopSay();const txt=q.o.length>2?q.o.map(plain):[];txt.forEach(t=>say(t.replace(/_+/g,'blank'),S.rate))}
}
function submit(g,si,q,v,ok){
  const id=qid(g,si,q);S.ans[id]={v,ok};save();
  sfx(ok?'ok':'no');if(!q.vq||ok||true)praise(ok);
  const el=$('#q-'+q.n);
  if(el){const keep=window.scrollY;
    const tmp=document.createElement('div');tmp.innerHTML=qHTML(g,si,g.sections[si],q);const n=tmp.firstChild;el.replaceWith(n);
    wireQs(g,si,[q]);window.scrollTo(0,keep);}
  if(q.aud&&q.vq)say(q.aud,S.rate);
  renderTabs();$('#main .chip').textContent='Đúng '+secStat(g,si).d+'/'+secStat(g,si).t;
  const st=secStat(g,si);if(st.a===st.t&&st.t>0){const all=G.every(x=>x.sections.every((_,k)=>{const y=secStat(x,k);return y.a===y.t}));setTimeout(()=>{sfx(all?'win':'end');party()},400)}
}
function renderCards(s){
  const hide=!!peek['h'+S.gi+S.si];
  $('#main').innerHTML=`<div class="card"><div class="sechead"><h2 class="xmas">${s.icon} ${esc(s.name)}</h2><button class="btn" id="radio">📻 Radio đọc cả list</button><button class="btn ghost" id="stopr">⏹</button><button class="btn gold" id="hid">${hide?'👁 Hiện nghĩa':'🙈 Ẩn nghĩa (tự nhớ)'}</button></div><div class="instr">${esc(s.instr)}</div>
  <div class="cardsgrid">${s.cards.map(c=>{const d=DICT[c.w];return `<div class="vc ${hide?'hide':''}" data-w2="${esc(c.w)}"><div><span class="wd">${esc(c.w)}</span>${d.pos?`<span class="pos">${esc(d.pos)}</span>`:''} <button class="mini" data-say="${esc(c.w)}">🔊</button></div><div class="ip">/${esc(d.ipa)}/</div><div class="mn">${esc(d.m)}</div></div>`}).join('')}</div></div>`;
  $$('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();sayNow(b.dataset.say,.8)});
  $$('.vc').forEach(v=>v.onclick=()=>v.classList.toggle('hide'));
  $('#hid').onclick=()=>{peek['h'+S.gi+S.si]=!hide;renderMain()};
  $('#stopr').onclick=stopSay;
  $('#radio').onclick=()=>{stopSay();s.cards.forEach(c=>{say(c.w,.8);say(c.w,.8)})};
}
function renderWF(s){
  $('#main').innerHTML=`<div class="card"><div class="sechead"><h2 class="xmas">${s.icon} ${esc(s.name)}</h2><button class="btn" id="radio">📻 Radio</button><button class="btn ghost" id="stopr">⏹</button></div><div class="instr">${esc(s.instr)}</div>
  <div style="overflow-x:auto"><table class="wf"><tr><th>Noun (n)</th><th>Verb (v)</th><th>Adjective (adj)</th><th>Adverb (adv)</th><th>Nghĩa</th></tr>
  ${D.wf.map(r=>`<tr>${r.slice(0,4).map(c=>`<td>${c?c.split(' / ').map(x=>`<span class="sp1" data-say="${esc(x)}">${esc(x)} 🔊</span>`).join(''):'—'}</td>`).join('')}<td>${esc(r[4])}</td></tr>`).join('')}</table></div>
  <div class="card" style="margin-top:10px;background:var(--soft)"><b>📌 Lưu ý các dạng biến đổi thường gặp trong đề Unit 5</b><ul>${D.wfNotes.map(n=>`<li>${wordify(n)}</li>`).join('')}</ul></div></div>`;
  $$('[data-say]').forEach(b=>b.onclick=()=>sayNow(b.dataset.say,.8));
  $('#stopr').onclick=stopSay;$('#radio').onclick=()=>{stopSay();D.wf.forEach(r=>r.slice(0,4).forEach(c=>c&&c.split(' / ').forEach(x=>say(x,.8))))};
}

/* ===== bấm từ gạch chân ===== */
document.addEventListener('click',e=>{const w=e.target.closest('.w');if(!w)return;const k=w.dataset.w,d=DICT[k];if(!d)return;
  sayNow(k,.85);const m=modal(`<div class="word xmas">${esc(k)} ${d.pos?`<span class="chip">${esc(d.pos)}</span>`:''}</div><div class="serif" style="font-size:.8rem">/${esc(d.ipa)}/ <button class="btn" id="sw">🔊 Nghe</button></div><div style="font-weight:700;font-size:.9rem;margin:8px 0;color:var(--green2)">${esc(d.m)}</div><div class="row"><span class="sp"></span><button class="btn red" id="cl">Đóng</button></div>`);
  m.querySelector('#sw').onclick=()=>sayNow(k,.85);m.querySelector('#cl').onclick=()=>m.remove()});

/* ===== web Ms.Pu ===== */
document.addEventListener('pu:ready',e=>{const d=e.detail||{};
  if(d.mode==='solo'){S.mode='solo';S.name=d.name||S.name}
  else if(d.mode==='group'){S.mode='group';if(d.roster&&d.roster.length){S.roster=d.roster.map(n=>({n:typeof n==='string'?n:(n.n||n.name),p:0}));S.bag=[];S.cur=-1}}
  save();renderTools()});

/* ===== trang trí ===== */
(function deco(){
  const L=$('#lights'),cols=['#ffd23f','#2ee59d','#ff6b81','#7bd3ff'];
  for(let i=0;i<60;i++){const b=document.createElement('i');b.style.left=(i*2.2+.5)+'%';b.style.background=cols[i%4];b.style.animationDelay=(i%7)*.2+'s';L.appendChild(b)}
  const sn=$('#snow');for(let i=0;i<22;i++){const s=document.createElement('span');s.innerHTML='<svg class="tt-e" aria-hidden="true"><use href="#tt-mai"/></svg>';s.style.left=Math.random()*100+'%';s.style.fontSize=(10+Math.random()*12)+'px';s.style.animationDuration=(9+Math.random()*10)+'s';s.style.animationDelay=-Math.random()*14+'s';sn.appendChild(s)}
})();

applySize();renderTools();renderTabs();renderMain();startTick();
})();
