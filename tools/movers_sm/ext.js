/* ================= MOVERS · Super Minds: Listening / Reading / Speaking / Writing ================= */
const LS=U.L||[],RS=U.RD||[],SPK=U.SP||[],WRT=U.WR||[];
st.ex=st.ex||{};st.sp=st.sp||{};st.wr=st.wr||{};st.subOf=st.subOf||{};
const SHAPES={triangle:'<polygon points="50,8 94,88 6,88"/>',square:'<rect x="14" y="14" width="72" height="72"/>',pentagon:'<polygon points="50,6 95,39 78,92 22,92 5,39"/>',hexagon:'<polygon points="27,8 73,8 96,50 73,92 27,92 4,50"/>',circle:'<circle cx="50" cy="50" r="43"/>'};
const SHC={triangle:'#2ab7ca',square:'#f28c28',pentagon:'#e63946',hexagon:'#43aa3b',circle:'#f4c430'};
function SHP(n){
 if(n.startsWith('clk')){const [h,mi]=n.slice(3).split(':').map(Number);const ma=mi*6,ha=(h%12)*30+mi/2;let tk='';for(let i=0;i<12;i++){const a=i*30*Math.PI/180;tk+=`<line x1="${50+38*Math.sin(a)}" y1="${50-38*Math.cos(a)}" x2="${50+(i%3?34:31)*Math.sin(a)}" y2="${50-(i%3?34:31)*Math.cos(a)}" stroke="#3a2a1e" stroke-width="${i%3?2:3.5}"/>`}
  return `<svg class="e" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#fff" stroke="#e63946" stroke-width="7"/>${tk}<line x1="50" y1="50" x2="${50+22*Math.sin(ha*Math.PI/180)}" y2="${50-22*Math.cos(ha*Math.PI/180)}" stroke="#1d3557" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+33*Math.sin(ma*Math.PI/180)}" y2="${50-33*Math.cos(ma*Math.PI/180)}" stroke="#1d3557" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#e63946"/></svg>`}
 if(n==='side')return `<svg class="e" viewBox="0 0 100 100"><polygon points="50,8 94,88 6,88" fill="#fde3b0" stroke="#3a2a1e" stroke-width="3"/><line x1="6" y1="88" x2="94" y2="88" stroke="#e63946" stroke-width="9" stroke-linecap="round"/></svg>`;
 if(n==='angle')return `<svg class="e" viewBox="0 0 100 100"><polygon points="50,8 94,88 6,88" fill="#fde3b0" stroke="#3a2a1e" stroke-width="3"/><path d="M6 88 L30 88 A24 24 0 0 0 17.6 67Z" fill="#e63946" opacity=".55"/><path d="M30 88 A24 24 0 0 0 17.6 67" fill="none" stroke="#e63946" stroke-width="6"/></svg>`;
 return `<svg class="e" viewBox="0 0 100 100"><g fill="${SHC[n]||'#999'}" stroke="#3a2a1e" stroke-width="3">${SHAPES[n]||''}</g></svg>`}
const VOICE_OF=w=>/^(Ben|Mr|Horax|Adam|Jim|Sam|Oliver|Mike|Tom|Dad|Boy|Man)/i.test(w||'')?'bm_george':/^(Zelda|Zoe|Emma)/i.test(w||'')?'af_bella':'af_heart';

/* ---------- audio player (audio gốc của sách) ---------- */
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function apHTML(src,label,id){return `<div class="ap" id="ap_${id}"><audio preload="metadata" src="a/${src}.mp3"></audio><button class="btn red apb" data-apl="${id}">▶ Nghe</button><button class="btn ghost sm" data-apr="${id}" title="Lùi 5 giây">⏪ 5s</button><div class="apbar" data-aps="${id}"><i></i></div><span class="apt">0:00</span><select class="apsp" data-apsp="${id}" title="Tốc độ"><option value="1">1×</option><option value="0.85">0.85×</option><option value="0.7">0.7×</option></select><button class="btn ghost sm" data-aploop="${id}" title="Lặp lại">🔁</button><span class="aplab">🎧 ${esc(label)}</span></div>`}
function apWire(){$$('.ap').forEach(el=>{const a=el.querySelector('audio'),b=el.querySelector('.apb'),bar=el.querySelector('.apbar i'),t=el.querySelector('.apt');
 const up=()=>{bar.style.width=(a.duration?a.currentTime/a.duration*100:0)+'%';t.textContent=fmt(a.currentTime)+' / '+fmt(a.duration)};
 a.ontimeupdate=up;a.onloadedmetadata=up;a.onplay=()=>{b.textContent='⏸ Tạm dừng';el.classList.add('on')};a.onpause=()=>{b.textContent=a.ended?'▶ Nghe lại':'▶ Nghe tiếp';el.classList.remove('on')};a.onended=()=>{b.textContent='▶ Nghe lại';el.classList.remove('on')}})}
function apStopAll(except){$$('.ap audio').forEach(a=>{if(a!==except)a.pause()})}
document.addEventListener('click',e=>{const s=e.target.closest('[data-aps]');if(!s)return;const a=$('#ap_'+s.dataset.aps+' audio');if(!a||!a.duration)return;const r=s.getBoundingClientRect();a.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*a.duration});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.apsp){const a=$('#ap_'+t.dataset.apsp+' audio');if(a)a.playbackRate=+t.value}
 if(t.dataset.exsel){const [sec,ei,k]=t.dataset.exsel.split('|');const S=ES(sec,+ei);S.v['m'+k]=t.value===''?undefined:+t.value;save()}});

/* ---------- exercises ---------- */
const EK=(sec,ei)=>sec+'|'+ei;
function ES(sec,ei){return st.ex[EK(sec,ei)]||(st.ex[EK(sec,ei)]={v:{},show:0,mean:0})}
function exList(id){const L=LS.find(x=>x.id===id)||RS.find(x=>x.id===id);return L?L.ex:null}
function exCount(ex){if(['mc','pick','tf','gap','bank'].includes(ex.type))return ex.items.filter(x=>!x.ex).length;if(ex.type==='tick'||ex.type==='sort')return ex.items.length;
 if(ex.type==='order')return 1;if(ex.type==='match')return ex.left.length-(ex.ex?1:0);if(ex.type==='colour')return ex.key.filter(x=>!x.ex).length;return 0}
const okAns=(v,acc)=>{const n=nw(v);return !!n&&[].concat(acc).some(a=>nw(a)===n)};
const blanks=q=>(q.match(/_{3}/g)||[]).length;
function accOf(it,b){return blanks(it.q)>1?it.a[b]:it.a}
function firstMark(sec,ei,k,ok){mark(sec,ei+'_'+k,ok)}
function exScore(sec,ei,ex){const s=st.sc[sec];if(!s)return '';let d=0,t=0;Object.entries(s.done).forEach(([k,v])=>{if(k.split('_')[0]==String(ei)){t++;d+=v}});return t?`<span class="pill">⭐ ${d}/${exCount(ex)}</span>`:''}
function exBlock(sec,ex,ei){const S=ES(sec,ei);const hasM=ex.type==='mc'&&ex.items.some(x=>x.m);
 const head=`<div class="exh"><b class="exn">${ei+1}</b><b class="ext">${esc(ex.t)}</b><span class="sp"></span>${exScore(sec,ei,ex)}${hasM?`<button class="btn ghost sm" data-exmean="${sec}|${ei}">${S.mean?'🙈 Ẩn nghĩa':'👀 Nghĩa (GV)'}</button>`:''}<button class="btn ghost sm" data-exkey="${sec}|${ei}">${S.show?'🙈 Ẩn đáp án':'🔑 Đáp án (GV)'}</button><button class="btn ghost sm" data-exre="${sec}|${ei}" title="Làm lại">↺</button></div>`;
 return `<div class="exc t-${ex.type}" id="ex_${sec}_${ei}">${head}${ex.pic?`<div class="expic">${pic(ex.pic)}</div>`:''}<div class="exb">${exBody(sec,ex,ei,S)}</div></div>`}
function exBody(sec,ex,ei,S){const P=`${sec}|${ei}`;
 if(ex.type==='mc')return ex.items.map((it,k)=>{const r=S.v[k]||{};return `<div class="mq ${r.fin?(r.ok?'okq':'badq'):''}"><p class="q"><b>${k+1}.</b> ${esc(it.q).replace(/_{3}/g,r.fin?`<span class="gapw">${ex.items[k].pics?'?':esc(it.o[it.a])}</span>`:'<span class="gapw">&nbsp;?&nbsp;</span>')}</p>
  <div class="abcd ${it.pics?'pics4':''}">${it.o.map((o,j)=>`<button class="ab ${r.tr&&r.tr[j]?'bad':''} ${(r.fin||S.show)&&j===it.a?'ok':''}" data-exo="${P}|${k}|${j}" style="--c:${BC[j]}"><span class="k">${'ABCD'[j]}</span><span class="ot">${it.pics?`<span class="opic">${pic(o)}</span>`:esc(o)}</span>${S.mean&&it.m&&it.m[j]?`<span class="m">${esc(it.m[j])}</span>`:''}</button>`).join('')}</div></div>`}).join('');
 if(ex.type==='pick'||ex.type==='tf'){const opts=ex.type==='tf'?['✔','✘']:ex.opts;
  return ex.items.map((it,k)=>{const a=ex.type==='tf'?(it.a?0:1):it.a;const r=it.ex?{fin:1,ok:1,pick:a}:(S.v[k]||{});const done=r.fin;
   return `<div class="pr ${done?(r.ok?'okq':'badq'):''} ${it.ex?'exm':''}"><span class="q">${it.img?`<span class="pim">${pic(it.img)}</span>`:''}<b>${k+1}.</b> ${esc(it.q)}${it.ex?' <i class="hint">(ví dụ)</i>':''}${done&&it.fix&&ex.type==='tf'?` <span class="fix">→ ${esc(it.fix)}</span>`:''}</span><span class="pk">${opts.map((o,j)=>`<button class="pb ${ex.type==='tf'?(j?'n':'y'):''} ${r.tr&&r.tr[j]?'bad':''} ${(done||S.show)&&j===a?'ok':''}" data-exp="${P}|${k}|${j}">${esc(o)}</button>`).join('')}</span></div>`}).join('')}
 if(ex.type==='gap'||ex.type==='bank'){const bank=ex.type==='bank'?`<div class="bank">${ex.bank.map(w=>`<button class="chip ${ex.items.some((it,k)=>!it.ex&&nw(S.v[k+'_0'])===nw(w))?'used':''} ${ex.items.some(it=>it.ex&&nw(it.a[0])===nw(w))?'used ex':''}" data-exchip="${P}|${esc(w)}">${esc(w)}</button>`).join('')}</div>`:'';
  return bank+ex.items.map((it,k)=>{const n=Math.max(1,blanks(it.q));let b=0;const r=S.v['r'+k];
   const q=esc(it.q).replace(/_{3}/g,()=>{const j=b++;const acc=accOf(it,j);const val=it.ex?[].concat(acc)[0]:(S.v[k+'_'+j]||'');const st2=it.ex?'okf':r==null?'':okAns(val,acc)?'okf':'badf';
    return `<input class="gi ${st2}" data-gin="${P}|${k}|${j}" value="${esc(val)}" ${it.ex?'disabled':''} autocomplete="off" autocapitalize="off" spellcheck="false" size="${Math.max(6,Math.min(22,String([].concat(acc)[0]).length+2))}">${S.show&&!it.ex?`<span class="kans">${esc([].concat(acc)[0])}</span>`:''}`});
   return `<div class="gq2 ${it.ex?'exm':''}"><b>${k+1}.</b> ${q}${it.ex?' <i class="hint">(ví dụ)</i>':''}${it.ev&&S.show?`<div class="ev">📍 ${esc(it.ev)}</div>`:''}</div>`}).join('')+`<div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button></div>`}
 if(ex.type==='tick'){const chk=S.v.chk;return `<div class="ticks">${ex.items.map((it,j)=>{const sel=!!(S.v.sel&&S.v.sel[j]);const st2=chk?(sel===it.a?'okq':'badq'):'';return `<button class="tk ${sel?'sel':''} ${st2} ${S.show&&it.a?'keyon':''}" data-extk="${P}|${j}"><span class="tim">${pic(it.img)}</span><span class="tl">${esc(it.l)}</span><span class="box">${sel?'✔':''}</span></button>`}).join('')}</div><div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button></div>`}
 if(ex.type==='order'){const n=ex.lines.length;if(!S.v.perm){const idx=ex.lines.map((_,i)=>i).filter(i=>!(ex.first&&i===0));S.v.perm=(ex.first?[0]:[]).concat(shuffle(idx));S.v.seq=ex.first?[0]:[]}
  const seq=S.v.seq;const fin=seq.length===n;
  return `<p class="hint">Bấm các dòng theo đúng thứ tự (1 → ${n}). Bấm ↶ để bỏ dòng vừa chọn.</p><div class="ordl">${S.v.perm.map(i=>{const p=seq.indexOf(i);const ok=fin?(p===i):null;return `<button class="ol ${p>=0?'on':''} ${ok===true?'okq':ok===false?'badq':''}" data-exol="${P}|${i}"><span class="num">${p>=0?p+1:''}</span>${esc(ex.lines[i])}${S.show?`<span class="kans">${i+1}</span>`:''}</button>`}).join('')}</div><div class="row"><button class="btn ghost" data-exundo="${P}">↶ Bỏ dòng cuối</button>${fin?`<span class="pill">${seq.every((x,i)=>x===i)?'🎉 Đúng hết!':'Dòng đỏ chưa đúng vị trí – bấm ↺ làm lại'}</span>`:''}</div>`}
 if(ex.type==='match'){const L='abcdefghij'.split('');return `<div class="mt2"><div>${ex.left.map((q,i)=>{const pre=ex.ex&&i===0;const v=pre?ex.key[0]:S.v['m'+i];const r=S.v.chk&&!pre?(v===ex.key[i]?'okq':'badq'):'';
   return `<div class="ml ${r} ${pre?'exm':''}"><b>${i+1}.</b> <span>${esc(q)}</span><select data-exsel="${P}|${i}" ${pre?'disabled':''}><option value="">—</option>${ex.right.map((_,j)=>`<option value="${j}" ${v===j?'selected':''}>${L[j]}</option>`).join('')}</select>${S.show&&!pre?`<span class="kans">${L[ex.key[i]]}</span>`:''}</div>`}).join('')}</div>
   <div class="mr">${ex.right.map((a,j)=>`<div><b>${L[j]}</b> ${esc(a)} ${sayBtn(a,'sm')}</div>`).join('')}</div></div><div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button></div>`}
 if(ex.type==='sort'){const j=S.v.j||0;const q=ex.items[j];return `${q?`<div class="sortq"><span class="sl">${esc(q[0])}</span> <span class="hint">(${j+1}/${ex.items.length}) → bấm giỏ đúng 👇</span></div>`:'<p class="pill">🎉 Xong!</p>'}
  <div class="bins7">${ex.bins.map((b,k)=>`<button class="bn" data-exbin="${P}|${k}" style="--c:${['#ff4d6d','#3a86ff','#06c2a0','#ff9f1c','#8338ec','#2ec4b6','#d43d8f'][k%7]}"><span class="bl">${esc(b)}</span><span class="got">${ex.items.slice(0,j).filter(x=>x[1]===k).map(x=>esc(x[0])).join(' ')}${S.show?`<i class="kans">${ex.items.filter(x=>x[1]===k).map(x=>x[0]).join(' ')}</i>`:''}</span></button>`).join('')}</div>`}
 if(ex.type==='colour'){const f=S.v.fill||(S.v.fill={});ex.key.filter(x=>x.ex).forEach(x=>{if(!f[x.id])f[x.id]=x.c?{c:x.c}:{w:x.w}});const tool=S.v.tool||'red';
  const COLS=[['black','#222'],['red','#e63946'],['brown','#8b5a2b'],['green','#2a9d4b'],['blue','#3a86ff'],['yellow','#ffd23f'],['pink','#ff6fb5'],['purple','#8338ec'],['orange','#ff9f1c']];const CH=Object.fromEntries(COLS);
  return `<div class="pal">${COLS.map(([n,c])=>`<button class="pc ${tool===n?'on':''}" data-extool="${P}|${n}" style="background:${c}" title="${n}">${tool===n?'✔':''}</button>`).join('')}<button class="pc wr ${tool==='write'?'on':''}" data-extool="${P}|write">✏️ Viết</button><input class="gi" id="cwTxt" placeholder="chữ cần viết" value="${esc(S.v.txt||'')}" size="9"><button class="btn ghost sm" data-exerase="${P}">🧽 Xoá màu</button></div>
  <div class="cpic">${pic(ex.img)}${ex.spots.map(s=>{const v=f[s.id];const kk=S.show&&ex.key.find(x=>x.id===s.id);return `<button class="spot ${v?'has':''}" data-exspot="${P}|${s.id}" title="${esc(s.l)}" style="left:${s.x}%;top:${s.y}%;width:${s.r*2}%;--bg:${v&&v.c?(CH[v.c]||'#999'):'transparent'}">${v&&v.w?`<b class="wtxt">${esc(v.w)}</b>`:''}${kk?`<i class="kans">${esc(kk.c||kk.w)}</i>`:''}</button>`}).join('')}</div>
  <div class="row"><button class="btn red" data-exchk="${P}">✔ Kiểm tra</button><span class="hint">Chọn màu ở trên → bấm vào đồ vật. Muốn viết chữ: gõ chữ vào ô, chọn ✏️ rồi bấm vào chỗ cần viết.</span></div>${S.v.chk?`<div class="cres">${ex.key.filter(x=>!x.ex).map(x=>`<span class="pill ${S.v.res&&S.v.res[x.id]?'okp':'nop'}">${S.v.res&&S.v.res[x.id]?'✔':'✘'} ${esc((ex.spots.find(s=>s.id===x.id)||{}).l||x.id)}</span>`).join(' ')}</div>`:''}`}
 return ''}
/* giữ nguyên radio (audio sách) khi vẽ lại: chọn đáp án không làm ngừng / chạy lại từ đầu */
let KEEPAP=null;
function exRe(){const y=scrollY;const keep={};$$('.ap').forEach(el=>{const a=el.querySelector('audio');if(a)keep[el.id]=a});KEEPAP=keep;try{render()}finally{KEEPAP=null}
 Object.keys(keep).forEach(id=>{const el=document.getElementById(id);if(!el)return;const na=el.querySelector('audio'),oa=keep[id];if(na&&na!==oa){na.replaceWith(oa);const sp=el.querySelector('.apsp');if(sp)sp.value=String(oa.playbackRate);el.classList.toggle('on',!oa.paused)}});
 apWire();$$('.ap').forEach(el=>{const a=el.querySelector('audio'),b=el.querySelector('.apb');if(a&&b&&a.currentTime>0)b.textContent=a.paused?'▶ Nghe tiếp':'⏸ Tạm dừng';a&&a.ontimeupdate&&a.ontimeupdate()});scrollTo(0,y)}
function exClick(b,d){
 if(d.apl){const el=$('#ap_'+d.apl);const a=el&&el.querySelector('audio');if(!a)return true;stopVoice();if(a.paused){apStopAll(a);a.play().catch(()=>toast('Chưa phát được audio 😢'))}else a.pause();return true}
 if(d.apr){const a=$('#ap_'+d.apr+' audio');if(a)a.currentTime=Math.max(0,a.currentTime-5);return true}
 if(d.aploop){const a=$('#ap_'+d.aploop+' audio');if(a){a.loop=!a.loop;b.classList.toggle('on',a.loop);toast(a.loop?'🔁 Lặp lại: bật':'🔁 Lặp lại: tắt')}return true}
 if(d.scr){st.scr=st.scr||{};st.scr[d.scr]=!st.scr[d.scr];save();exRe();return true}
 const key=d.exo||d.exp||d.exmean||d.exkey||d.exre||d.exchk||d.extk||d.exol||d.exundo||d.exbin||d.extool||d.exspot||d.exerase||d.exchip;if(!key)return false;
 const p=key.split('|');const sec=p[0],ei=+p[1];const ex=exList(sec)[ei];const S=ES(sec,ei);
 if(d.exmean){S.mean=!S.mean;save();exRe();return true}
 if(d.exkey){S.show=!S.show;save();exRe();return true}
 if(d.exre){st.ex[EK(sec,ei)]={v:{},show:0,mean:0};const s=st.sc[sec];if(s)Object.keys(s.done).forEach(k=>{if(k.split('_')[0]==String(ei))delete s.done[k]});save();exRe();return true}
 if(d.exo||d.exp){const k=+p[2],j=+p[3];const it=ex.items[k];if(it.ex)return true;const a=ex.type==='tf'?(it.a?0:1):it.a;const r=S.v[k]||(S.v[k]={});if(r.fin)return true;
  if(j===a){r.fin=1;r.ok=!r.tr;firstMark(sec,ei,k,r.ok);good();if(ex.type==='mc'&&!it.pics)speak(it.q.replace(/_{3}/,it.o[a]));else if(ex.type!=='mc')speak(it.q.replace(/_{3}/,ex.type==='pick'?ex.opts[a]:''))}
  else{r.tr=r.tr||{};r.tr[j]=1;if(ex.type!=='mc'){r.fin=1;r.ok=0}firstMark(sec,ei,k,false);bad()}save();exRe();return true}
 if(d.extk){S.v.sel=S.v.sel||{};const j=+p[2];S.v.sel[j]=!S.v.sel[j];S.v.chk=0;sfx('tap');save();exRe();return true}
 if(d.exol){const i=+p[2];const seq=S.v.seq;if(seq.includes(i)||seq.length===ex.lines.length)return true;seq.push(i);sfx('pick');if(seq.length===ex.lines.length){const ok=seq.every((x,k)=>x===k);firstMark(sec,ei,0,ok);ok?(good(),confetti(40)):bad()}save();exRe();return true}
 if(d.exundo){const seq=S.v.seq;if(seq.length>(ex.first?1:0))seq.pop();save();exRe();return true}
 if(d.exbin){const k=+p[2];const j=S.v.j||0;const q=ex.items[j];if(!q)return true;if(k===q[1]){firstMark(sec,ei,j,!S.v.bad);S.v.bad=0;S.v.j=j+1;sfx('pick');if(/^[A-Z]$/.test(q[0]))speak(q[0]);if(S.v.j>=ex.items.length){good();confetti(50)}}else{S.v.bad=1;firstMark(sec,ei,j,false);bad()}save();exRe();return true}
 if(d.extool){S.v.tool=p[2];sfx('tap');save();exRe();return true}
 if(d.exerase){S.v.fill={};S.v.chk=0;save();exRe();return true}
 if(d.exspot){const id=p[2];const kx=ex.key.find(x=>x.id===id&&x.ex);if(kx){toast('Đây là ví dụ rồi nhé 😉');return true}const f=S.v.fill||(S.v.fill={});const tool=S.v.tool||'red';
  if(tool==='write'){const t=($('#cwTxt')||{}).value||S.v.txt||'';if(!t.trim()){toast('Gõ chữ cần viết vào ô ✏️ trước nhé');return true}f[id]={w:t.trim()}}else f[id]=f[id]&&f[id].c===tool?undefined:{c:tool};
  if(!f[id])delete f[id];S.v.chk=0;sfx('pop');save();exRe();return true}
 if(d.exchip){const w=p.slice(2).join('|');const inp=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.gin&&document.activeElement.dataset.gin.startsWith(sec+'|'+ei+'|')?document.activeElement:(lastGin&&lastGin.isConnected&&lastGin.dataset.gin.startsWith(sec+'|'+ei+'|')?lastGin:$$(`#ex_${sec}_${ei} input.gi:not([disabled])`).find(x=>!x.value));
  if(inp){inp.value=w;const q=inp.dataset.gin.split('|');S.v[q[2]+'_'+q[3]]=w;save();sfx('pick');const nx=$$(`#ex_${sec}_${ei} input.gi:not([disabled])`).find(x=>!x.value);if(nx){nx.focus();lastGin=nx}}return true}
 if(d.exchk){
  if(ex.type==='gap'||ex.type==='bank'){let all=0,good1=0;ex.items.forEach((it,k)=>{if(it.ex)return;const n=Math.max(1,blanks(it.q));const ok=[...Array(n)].every((_,j)=>okAns(S.v[k+'_'+j]||'',accOf(it,j)));S.v['r'+k]=ok?1:0;all++;if(ok)good1++;firstMark(sec,ei,k,ok);if(!ok)[...Array(n)].forEach((_,j)=>{if(!okAns(S.v[k+'_'+j]||'',accOf(it,j)))logErr([].concat(accOf(it,j))[0])})});
   good1===all?(good(),confetti(50)):(sfx('no'),toast(`Đúng ${good1}/${all} · ô đỏ sửa lại rồi bấm Kiểm tra lần nữa nhé`,2600))}
  else if(ex.type==='tick'){S.v.chk=1;let g=0;ex.items.forEach((it,j)=>{const ok=!!(S.v.sel&&S.v.sel[j])===it.a;if(ok)g++;firstMark(sec,ei,j,ok)});g===ex.items.length?(good(),confetti(50)):(sfx('no'),toast(`Đúng ${g}/${ex.items.length}`))}
  else if(ex.type==='match'){S.v.chk=1;let g=0,n=0;ex.left.forEach((_,i)=>{if(ex.ex&&i===0)return;n++;const ok=S.v['m'+i]===ex.key[i];if(ok)g++;firstMark(sec,ei,i,ok)});g===n?(good(),confetti(50)):(sfx('no'),toast(`Đúng ${g}/${n}`))}
  else if(ex.type==='colour'){S.v.chk=1;S.v.res={};const f=S.v.fill||{};let g=0,n=0;ex.key.filter(x=>!x.ex).forEach(x=>{n++;let ok;
    if(x.w){const v=f[x.id]||f['clock'];ok=!!(v&&v.w&&nw(v.w)===nw(x.w))}else{const v=f[x.id];ok=!!(v&&v.c&&(x.c==='any'||v.c===x.c))}
    const wrongExtra=false;S.v.res[x.id]=ok;if(ok)g++;firstMark(sec,ei,x.id,ok)});g===n?(good(),confetti(60)):(sfx('no'),toast(`Đúng ${g}/${n} · nghe lại và sửa nhé`,2400))}
  save();exRe();return true}
 return true}
let lastGin=null;
document.addEventListener('focusin',e=>{if(e.target.dataset&&e.target.dataset.gin)lastGin=e.target});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.gin){const [sec,ei,k,j]=t.dataset.gin.split('|');const S=ES(sec,+ei);S.v[k+'_'+j]=t.value;t.classList.remove('okf','badf');save()}
 if(t.id==='cwTxt'){const c=t.closest('.exc');if(c){const [sec,ei]=c.id.slice(3).split(/_(?=\d+$)/);ES(sec,+ei).v.txt=t.value;save()}}
 if(t.dataset.spin!=null){st.sp[t.dataset.spin]=Object.assign(st.sp[t.dataset.spin]||{},{v:t.value});save()}
 if(t.dataset.wrin!=null){st.wr[t.dataset.wrin]=Object.assign(st.wr[t.dataset.wrin]||{},{v:t.value});save()}});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.dataset&&t.dataset.gin){const c=t.closest('.exc');const b=c&&c.querySelector('[data-exchk]');if(b)b.click()}});

/* ---------- Listening / Reading views ---------- */
function scriptBox(id,text){const on=st.scr&&st.scr[id];return `<button class="btn ghost sm" data-scr="${id}">${on?'🙈 Ẩn script':'📜 Script (GV)'}</button>${on?`<div class="script">${esc(text).replace(/\n/g,'<br>')}</div>`:''}`}
function vLis(L){const m=$('#view');
 m.innerHTML=`<h1 class="title">🎧 ${esc(L.t)}</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> <span class="hint">${esc(L.src)}</span></p>
 <div class="card lcard">${L.pic?`<div class="lpic">${pic(L.pic)}</div>`:''}<div class="lright"><p>${L.how||''}</p>${apHTML(L.audio,L.src.split('·').pop().trim(),L.id)}${L.audio2?apHTML(L.audio2,L.a2label||'Track 2',L.id+'b'):''}<div class="row" style="margin-top:.4em">${scriptBox(L.id,L.script)}</div></div></div>
 ${L.ex.map((ex,ei)=>exBlock(L.id,ex,ei)).join('')}${nextBtn(L.id)}`;apWire()}
function vRd(R){const m=$('#view');const exs=R.ex.map((ex,ei)=>exBlock(R.id,ex,ei)).join('');
 const comic=R.comic?`<div class="comic">${R.comic.map(([img,t],i)=>`<div class="cp"><img src="img/${img}.jpg" alt=""><div class="ct">${t.split('|').map(l=>{const k=l.indexOf(':');const w=l.slice(0,k),s=l.slice(k+1).trim();return `<p data-say="${esc(s)}"><b>${esc(w)}:</b> ${esc(s)} <span class="mini">🔊</span></p>`}).join('')}</div></div>`).join('')}</div>`:'';
 const top=`<h1 class="title">📖 ${esc(R.t)}</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> <span class="hint">${esc(R.src)}</span></p>`;
 const ap=R.audio?apHTML(R.audio,R.src.split('·').filter(x=>/Track/.test(x)).join(' ').trim()||'audio',R.id):'';
 if(R.split)m.innerHTML=top+`<div class="split"><div class="rtext"><p class="hint">${R.how||''}</p>${ap}<div class="rbody">${R.text.startsWith('<div')||R.text.startsWith('<p')?R.text:'<p>'+R.text+'</p>'}</div></div><div class="rq">${exs}</div></div>${nextBtn(R.id)}`;
 else m.innerHTML=top+`<div class="card"><p>${R.how||''}</p>${ap}</div>${comic}${exs}${nextBtn(R.id)}`;apWire()}
function nextBtn(id){const ids=ALL.map(x=>x[0]);const i=ids.indexOf(id);const n=ALL[i+1];return n?`<div class="row" style="justify-content:flex-end;margin:1em 0"><button class="btn" data-tab="${n[0]}">Tiếp: ${n[1]} ▶</button></div>`:''}

/* ---------- Speaking (AI) ---------- */
const hasYLE=()=>!!window.YLE;
const stars=sc=>sc>=9?'⭐⭐⭐':sc>=7?'⭐⭐':sc>=4?'⭐':'💪';
function aiRes(r){if(!r)return'';if(r.wait)return '<p class="hint">🤖 Đang chấm…</p>';
 return `<div class="air ${r.ok?'y':'n'}"><b>${stars(r.score)} ${r.score}/10</b> ${r.praise?esc(r.praise):''} <span class="hint">${r.src==='local'||r.src==='key'?'(máy chấm nhanh)':'(AI chấm)'}</span>
 ${r.corrected?`<div class="cor">✅ ${esc(r.corrected)} ${sayBtn(r.corrected,'sm')}</div>`:''}${r.errors&&r.errors.length?`<div class="errs">${r.errors.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${r.tip_vi?`<div class="tip">💡 ${esc(r.tip_vi)}</div>`:''}${r.model?`<div class="tip">📗 Câu mẫu: <b>${esc(r.model)}</b> ${sayBtn(r.model,'sm')}</div>`:''}</div>`}
function vSpk(){const m=$('#view');
 m.innerHTML=`<h1 class="title">🗣️ Speaking · Nói với AI</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> Giống phần thi nói Movers: nhìn tranh, nghe câu hỏi rồi trả lời <b>thành câu đầy đủ</b>.</p>
 <div class="card row"><span class="hint">🔊 nghe câu hỏi → 🎤 bấm và nói (hoặc gõ vào ô) → ✔ Chấm. AI chấm đúng nghĩa + đúng ngữ pháp và sửa câu cho em.${hasYLE()&&YLE.canMic?'':' <b>Máy này chưa có micro nhận giọng – em gõ câu trả lời nhé.</b>'}</span></div>
 ${SPK.map((q,i)=>{const r=st.sp[i]||{};return `<div class="card spc">${q.pic?`<div class="sppic">${pic(q.pic)}</div>`:''}<div class="spr"><p class="spq"><b>${i+1}.</b> ${esc(q.q)} ${sayBtn(q.q)}</p>
  <div class="row"><input class="inp spin" data-spin="${i}" value="${esc(r.v||'')}" placeholder="Câu trả lời của em…" autocomplete="off"><button class="mic" data-spmic="${i}">🎤</button><button class="btn red" data-spgo="${i}">✔ Chấm</button><button class="btn ghost sm" data-spm="${i}">${r.showm?'🙈':'💡 Câu mẫu (GV)'}</button></div>
  ${r.showm?`<p class="tip">📗 ${esc(q.m)} ${sayBtn(q.m,'sm')}</p>`:''}<div id="spr${i}">${aiRes(r.res)}</div></div></div>`}).join('')}${nextBtn('spk')}`}
function vWri(){const m=$('#view');
 m.innerHTML=`<h1 class="title">✍️ Writing · Dịch câu sang tiếng Anh</h1><p class="lead"><span class="bookb">📘 ${esc(U.book)}</span> Đọc câu tiếng Việt, viết câu tiếng Anh. <b>Không cần giống từng chữ</b> – đúng nghĩa và đúng ngữ pháp là được. Nhớ viết hoa đầu câu và dấu chấm nhé!</p>
 ${WRT.map((w,i)=>{const r=st.wr[i]||{};return `<div class="card wrc"><p class="wrq"><b>${i+1}.</b> 🇻🇳 ${esc(w.vi)}</p><div class="row"><textarea class="inp wrin" data-wrin="${i}" rows="${w.free?3:1}" placeholder="Write in English…" spellcheck="false">${esc(r.v||'')}</textarea><button class="btn red" data-wrgo="${i}">✔ Chấm</button><button class="btn ghost sm" data-wrm="${i}">${r.showm?'🙈':'💡 Đáp án mẫu (GV)'}</button></div>
  ${r.showm?`<p class="tip">📗 ${esc(w.free?w.m:w.a.join('  ·  '))}</p>`:''}<div id="wrr${i}">${aiRes(r.res)}</div></div>`}).join('')}${nextBtn('wri')}`}
const EXP=s=>' '+nw(s).replace(/\bwhat's\b/g,'what is').replace(/\bit's\b/g,'it is').replace(/\bi'm\b/g,'i am').replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(he|she|it)'s got\b/g,'$1 has got').replace(/\b(\w+)n't\b/g,(m,a)=>a==='can'?'cannot':a==='won'?'will not':a+' not').replace(/\bcan not\b/g,'cannot').replace(/\b(he|she|they|you|we)'re\b/g,'$1 are').replace(/\b(he|she)'s\b/g,'$1 is').replace(/\s+/g,' ')+' ';
function simW(a,b){const A=EXP(a).trim().split(' '),B=EXP(b).trim().split(' ');return 1-lev(A,B)/Math.max(A.length,B.length)}
function localW(w,ans){if(w.free){const n=ans.split(/[.!?]+/).filter(s=>s.trim().split(/\s+/).length>=3).length;const k=(w.k||[]).filter(x=>EXP(ans).includes(' '+nw(x)+' ')||EXP(ans).includes(nw(x))).length;const sc=Math.min(10,n*2+k*2);return {score:sc,ok:sc>=7,src:'local',tip_vi:'Máy chấm nhanh: đếm số câu và từ khoá. Cài AI để được sửa ngữ pháp chi tiết.',model:w.m}}
 let best=0,bm=w.a[0];w.a.forEach(a=>{const s=simW(a,ans);if(s>best){best=s;bm=a}});
 if(best>=.999)return {score:10,ok:true,src:'key',praise:'Perfect!',corrected:bm};
 if(best>=.8)return {score:7,ok:true,src:'local',praise:'Almost!',corrected:bm,tip_vi:'Gần đúng rồi! So sánh với câu đúng ở trên để sửa chỗ khác nhé.'};
 return {score:Math.round(best*6),ok:false,src:'local',model:bm,tip_vi:'Chưa đúng. Xem câu mẫu, chú ý cấu trúc của bài nhé.'}}
function capFix(r,ans){if(r&&r.ok&&ans&&!/^[A-Z]/.test(ans.trim())){r.tip_vi=(r.tip_vi?r.tip_vi+' ':'')+'Nhớ viết hoa chữ cái đầu câu nhé!'}return r}
function wrGo(i){const w=WRT[i];const ans=((st.wr[i]||{}).v||'').trim();if(!ans){toast('Em viết câu trả lời trước nhé ✍️');return}
 const loc=localW(w,ans);const done=r=>{r=capFix(r,ans);st.wr[i]=Object.assign(st.wr[i]||{},{res:r});if((st.sc.wri||{done:{}}).done[i]==null)mark('wri',i,r.ok);save();const el=$('#wrr'+i);if(el)el.innerHTML=aiRes(r);r.ok?(good(),r.score>=9&&confetti(30)):sfx('no')};
 if(loc.src==='key'||!hasYLE()){done(loc);return}
 const el=$('#wrr'+i);if(el)el.innerHTML=aiRes({wait:1});
 YLE.grade({q:'Translate into English: '+w.vi,ans,level:'movers',model_answer:w.free?w.m:w.a[0],keywords:w.k||[],free:!!w.free,
  context:'WRITING task (not speaking, no picture). The child must '+(w.free?'write 3 sentences: '+w.vi:'translate this Vietnamese sentence into English: "'+w.vi+'". Accepted answers: '+w.a.join(' | '))+'. Accept ANY natural English with the same meaning and correct grammar; it does not have to match the model word for word. Small spelling mistakes count as errors.'})
 .then(r=>{if(r.src==='local')r=loc;else if(!r.ok&&!w.free)r.model=w.a[0];done(r)}).catch(()=>done(loc))}
function spGo(i){const q=SPK[i];const ans=((st.sp[i]||{}).v||'').trim();if(!ans){toast('Em bấm 🎤 nói hoặc gõ câu trả lời nhé');return}
 const done=r=>{st.sp[i]=Object.assign(st.sp[i]||{},{res:r});if((st.sc.spk||{done:{}}).done[i]==null)mark('spk',i,r.ok);save();const el=$('#spr'+i);if(el)el.innerHTML=aiRes(r);r.ok?(good(),r.score>=9&&confetti(30)):sfx('no');if(r.corrected)setTimeout(()=>speak(r.corrected),400)};
 if(!hasYLE()){done(localW({a:[q.m],k:q.k},ans));return}
 const el=$('#spr'+i);if(el)el.innerHTML=aiRes({wait:1});
 YLE.grade({q:q.q,ans,level:'movers',model_answer:q.m,keywords:q.k,context:q.ctx||'',free:!!q.free}).then(r=>{if(!r.ok&&r.src!=='local')r.model=q.m;if(r.src==='local'&&!r.ok)r.model=q.m;done(r)}).catch(()=>done(localW({a:[q.m],k:q.k},ans)))}
function skillClick(b,d){
 if(d.spmic!=null){const i=+d.spmic;if(!hasYLE()||!YLE.canMic){toast('Máy này chưa nghe được giọng nói 😢 Em gõ câu trả lời nhé',3500);return true}stopVoice();b.classList.add('rec');b.textContent='🔴';
  YLE.mic('en-GB').then(t=>{b.classList.remove('rec');b.textContent='🎤';const inp=$(`[data-spin="${i}"]`);if(inp){inp.value=t;st.sp[i]=Object.assign(st.sp[i]||{},{v:t});save()}spGo(i)}).catch(()=>{b.classList.remove('rec');b.textContent='🎤';toast('Chưa nghe rõ, em thử lại nhé 🎤')});return true}
 if(d.spgo!=null){spGo(+d.spgo);return true}
 if(d.spm!=null){const i=+d.spm;st.sp[i]=Object.assign(st.sp[i]||{},{showm:!(st.sp[i]||{}).showm});save();exRe();return true}
 if(d.wrgo!=null){wrGo(+d.wrgo);return true}
 if(d.wrm!=null){const i=+d.wrm;st.wr[i]=Object.assign(st.wr[i]||{},{showm:!(st.wr[i]||{}).showm});save();exRe();return true}
 if(b.id==='bAI'){aiOpen();return true}
 return false}
function aiOpen(){const o=$('#ovAI');if(!o)return;o.classList.add('on');const s=$('#aiState');s.textContent='Đang kiểm tra…';if(!hasYLE()){s.textContent='Chưa nạp được bộ chấm AI.';return}YLE.aiStatus().then(ok=>{s.innerHTML=ok?'✅ AI đang bật – bài nói và bài viết được AI chấm.':'⚠️ Chưa có khoá AI – máy sẽ chấm nhanh (so với đáp án mẫu). Nhập mật khẩu GV + khoá Gemini để bật.'})}
document.addEventListener('click',e=>{const b=e.target.closest('#aiSave');if(!b)return;const p=$('#aiPin').value.trim(),k=$('#aiKey').value.trim();if(!p||!k){toast('Nhập mật khẩu GV và khoá AI');return}b.textContent='Đang lưu…';
 YLE.setKey(p,k).then(r=>{b.textContent='Lưu khoá';if(r&&r.ok){toast('✅ Đã lưu khoá AI',3000);aiOpen()}else toast(r&&r.error==='Sai mật khẩu'?'Sai mật khẩu giáo viên':'Chưa lưu được: '+esc((r&&r.error)||'lỗi'),4000)}).catch(()=>{b.textContent='Lưu khoá';toast('Mất kết nối, thử lại nhé')})});
