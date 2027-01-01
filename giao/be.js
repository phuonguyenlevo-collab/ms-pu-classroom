/* =====================================================================
   be.js · trang của học sinh khi mở link giao bài (giao/?b=MÃ)
   GB.run({root,bai,demo,luu,bao}) : root = khung vẽ, bai = nội dung bài giao, demo = bản xem thử (không lưu, không báo điểm)
   Nội dung bai: {id,upd,name,due,note,kind:'voc'|'part',th:theme,words:[{w,n,ipa,vi,im,au, p:loại từ, fam:[{w,ipa,p,vi,au}] các dạng từ chép tiếp ngay sau từ này}],moi:[từ gây nhiễu {w,im}],mode,games,q,redo, les,ten,path,phan}
   ===================================================================== */
{
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON={spk:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>'},i=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}return a};
const same=(a,b)=>{const f=s=>String(s).trim().replace(/[’‘`]/g,"'").replace(/\s+/g,' ').toLowerCase();return f(a)===f(b)};
/* cách gọi người học theo nhóm tuổi của theme: con · em · bạn */
const xh=B=>{const x=THEME_XH(B.th);return[x,x[0].toUpperCase()+x.slice(1)]};
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const GOC=new URL('../',document.currentScript.src).href;
const LOAI={n:'danh từ',v:'động từ',a:'tính từ',r:'trạng từ'},loai=p=>String(p||'').split('/').map(x=>LOAI[x]).filter(Boolean).join(', ');
const DD=s=>{const p=String(s||'').split('-');return p.length===3?`${+p[2]}/${+p[1]}`:''};
const GN={pic:'Nhìn hình, chọn từ',listen:'Nghe, chọn hình',gap:'Điền chữ còn thiếu',order:'Xếp chữ thành từ',write:'Nghe và tự viết lại'};

/* ---------- âm thanh ---------- */
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.state==='suspended'&&AC.resume()}catch(e){}return AC};
const am=()=>{try{return Math.max(.001,(+(localStorage.getItem('pu-fx-vol')||100))/100)}catch(e){return 1}};
const tone=(f,t,d,type,v)=>{const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime((v||.2)*am(),s+.015);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.05)};
const SFX={tap:()=>tone(660+Math.random()*300,0,.1,'sine',.18),ting:()=>{tone(1047,0,.14);tone(1568,.07,.22)},ok:()=>[523,659,784,1047].forEach((f,k)=>tone(f,k*.08,.3)),no:()=>{tone(330,0,.18,'square',.07);tone(247,.15,.32,'square',.07)},
 win:()=>[523,523,523,659,784,659,784,1047].forEach((f,k)=>{tone(f,[0,.14,.28,.42,.6,.78,.92,1.08][k],k===7?.9:.26,'triangle',.22);tone(f/2,[0,.14,.28,.42,.6,.78,.92,1.08][k],.25,'sine',.14)})};
/* một thẻ audio dùng lại suốt bài: iPad chỉ cho tự phát trên thẻ đã được chạm mở */
let A=null,tk=0;const hx=t=>{const k=t.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']+/g,' ').trim();let h=5381;for(const c of k)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const may=(t,n)=>{try{const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));if(!vs.length)return on(t,n);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=vs.find(v=>/natural|online/i.test(v.name))||vs.find(v=>/en-GB/i.test(v.lang))||vs[0];u.lang=u.voice.lang;u.rate=.85;speechSynthesis.speak(u)}catch(e){on(t,n)}};
const on=(t,n)=>{A.onerror=null;if(n!==tk)return;A.src='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en-GB&q='+encodeURIComponent(t);A.play().catch(()=>{})};
function say(w){const n=++tk;A=A||new Audio();try{speechSynthesis.cancel()}catch(e){}
 const L=[w.au&&(/^data:/.test(w.au)?w.au:GOC+w.au),GOC+'voice/chung/'+hx(w.w)+'.mp3'].filter(Boolean);
 const go=()=>{if(n!==tk)return;const u=L.shift();if(!u)return may(w.w,n);let x=0;const next=()=>{if(!x){x=1;go()}};A.onerror=next;A.src=u;A.play().catch(e=>{if(e&&e.name==='NotSupportedError')next()})};go()}
const hush=()=>{tk++;try{A&&A.pause();speechSynthesis.cancel()}catch(e){}};

const pic=(w,c='')=>w.im?`<img class="pic ${/\.svg|^data:/.test(w.im)?'':'ph'} ${c}" src="${esc(/^data:/.test(w.im)?w.im:GOC+w.im)}" alt="${esc(w.vi||'')}">`:`<span class="pic noimg ${c}" aria-hidden="true">${esc(w.w[0]||'?')}</span>`;
const HINH=T=>{const k=Object.keys(THEME).find(k=>THEME[k]===T);return(THUONG.D[k]||[]).map(x=>THUONG.F(x[0]))};
function roi(T,n){const bo=HINH(T);if(RM()||document.hidden)return;if(T.nh==='lon')n=Math.ceil(n/3);const W=innerWidth,H=innerHeight;for(let k=0;k<n;k++){const e=document.createElement('img'),z=34+Math.random()*34,x=Math.random()*W,s=(Math.random()-.5)*160;e.className='roi';e.alt='';e.src=bo.length?bo[k%bo.length]:GOC+'giao/img/'+T.bits[k%T.bits.length]+'.svg';e.style.width=e.style.height=z+'px';document.body.appendChild(e);
 e.animate([{transform:`translate(${x}px,-80px) rotate(0)`},{transform:`translate(${x+s}px,${H+60}px) rotate(${s*4}deg)`}],{duration:1500+Math.random()*1200,delay:Math.random()*350,fill:'both',easing:'ease-in'}).onfinish=()=>e.remove()}}

/* ---------- chặn copy, dán để học sinh tự gõ từng chữ ----------
   goc = trang của bé (chat=1: chặn cả gợi ý bàn phím) hoặc document của bài có sẵn trong khung (chỉ chặn dán, kéo thả, copy).
   Chữ gõ tay mỗi lần chỉ thêm 1 ký tự (vài bàn phím điện thoại gộp 2), nên chữ hiện ra một lượt là dán, gợi ý hoặc đọc bằng giọng. */
function chan(goc,xg,chat){
 const X=new AbortController(),on=(t,f)=>goc.addEventListener(t,f,{capture:true,signal:X.signal}),D=goc.ownerDocument||goc;let gio=0;
 const la=t=>t&&t.matches&&(chat?t.matches('input[data-c],#wi,.goo,#tra:not([data-vi])'):t.matches('input,textarea,[contenteditable]'));
 const nhac=()=>{let n=D.querySelector('.gb-nhac');if(!n){n=D.createElement('div');n.className='gb-nhac';n.setAttribute('role','status');n.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483000;background:#33251d;color:#fff;font:700 18px/1.4 "Be Vietnam Pro",system-ui,sans-serif;padding:11px 22px;border-radius:14px;max-width:92vw;text-align:center;pointer-events:none';D.body.appendChild(n)}n.textContent=`${xg[0].toUpperCase()+xg.slice(1)} tự gõ từng chữ nha, không dán được đâu.`;clearTimeout(gio);gio=setTimeout(()=>n.remove(),2600)};
 const cam=e=>{if(la(e.target)||e.target.matches&&e.target.matches('#tra')){e.preventDefault();e.stopPropagation();nhac()}};
 on('paste',cam);on('drop',cam);
 on('dragstart',e=>e.preventDefault());
 on('copy',e=>e.preventDefault());on('cut',e=>e.preventDefault());
 on('beforeinput',e=>{const t=e.target,k=e.inputType||'';if(!la(t))return;
  if(/^insertFrom(Paste|Drop|Yank)/.test(k)||(chat&&(k==='insertReplacementText'||k==='insertFromDictation'||(k==='insertText'&&(e.data||'').length>1))))return cam(e);t._cu=t.value});
 if(chat){on('contextmenu',e=>e.preventDefault());
  on('input',e=>{const t=e.target;if(!la(t))return;const cu=t._cu==null?t._gb||'':t._cu;t._cu=null;if(t.value.length-cu.length>2){t.value=cu;e.stopPropagation();nhac();t.blur();t.focus({preventScroll:true})/* để bàn phím điện thoại quên chữ đang gợi ý */}t._gb=t.value})}
 return()=>X.abort()}

const nhacLen=()=>{if(window.GNHAC){GNHAC.chay=1;GNHAC.bat()}};
function run(o){
const R=o.root,B=o.bai,demo=!!o.demo,T=THEME[B.th]||THEME.bien,[xg,Xg]=xh(B),$=s=>R.querySelector(s),$$=s=>[...R.querySelectorAll(s)];
const KEY='pu-giao-'+B.id,ST={get(){if(demo)return null;try{const v=JSON.parse(localStorage.getItem(KEY));return v&&v.upd===B.upd?v:null}catch(e){return null}},set(){if(demo||!r)return;try{localStorage.setItem(KEY,JSON.stringify(Object.assign({upd:B.upd},r)))}catch(e){}}};
let r=ST.get(),lock=0,shown=-1,dead=0,wait=0;
R.className='be';R.dataset.nh=T.nh;R.style.cssText=T.css;
const th=THEME[B.th]?B.th:'bien',laChoi=g=>/^choi/.test(g),soCau=g=>laChoi(g)?Math.max(B.q+2,5):B.q;let choi=null;
/* danh sách chép: mỗi từ rồi tới các dạng từ của nó. gi = từ thứ mấy, k = dạng thứ mấy, of = từ này có mấy dạng */
const CHEP=B.words.flatMap((w,gi)=>[w,...(w.fam||[])].map((f,k,a)=>({w:f.w,n:w.n,ipa:f.ipa,vi:f.vi,au:f.au,p:f.p,im:w.im,gi,k,of:a.length})));
const tot=()=>CHEP.length+B.games.reduce((a,g)=>a+soCau(g),0);
const frac=()=>{if(!r)return 0;if(r.step==='end')return 1;const d=r.step==='copy'?r.wi:r.step==='game'?CHEP.length+B.games.slice(0,r.gi).reduce((a,g)=>a+soCau(g),0)+r.qi:tot();return d/tot()*.94};

/* ---------- báo về cho cô ---------- */
function bao(){if(o.bao&&r)o.bao({p:Math.round(frac()*100),xong:r.step==='end',min:Math.max(1,Math.round((r.ms||0)/6e4)),ok:r.ok,tot:r.tot,sai:r.wrong,chep:r.step==='copy'?(r.list[r.wi]&&r.list[r.wi].gi!=null?r.list[r.wi].gi:r.wi):B.words.length})}
const tick=setInterval(()=>{if(dead)return clearInterval(tick);if(r&&r.step!=='end'&&!document.hidden&&Date.now()-wait<12e4){r.ms=(r.ms||0)+5000;ST.set()}},5000);

/* ---------- vẽ ---------- */
const top=()=>T.svg();
const sheet=(h,c='')=>`<div class="sheet ${c}">${h}</div>`;
function cover(){const n=CHEP.reduce((a,w)=>a+w.n,0);return top()+sheet(`<p>Bài tập cô Uyên giao cho</p><h1>${esc(B.name)}</h1>${B.note?`<p class="say">${esc(B.note)}</p>`:''}<div class="tags"><span>${B.words.length} từ</span>${CHEP.length>B.words.length?`<span>${CHEP.length-B.words.length} word form</span>`:''}<span>Chép ${n} lần</span>${B.games.length?`<span>${B.games.length} vòng luyện</span>`:''}${DD(B.due)?`<span>Hạn ${DD(B.due)}</span>`:''}</div><button class="go" data-a="start">Bắt đầu</button>`,'mid')}
const line=()=>`<div class="lt"><b>${esc(T.say)}</b><div class="pg"><i style="width:${Math.round(frac()*100)}%"></i></div></div>`;
function copy(){const w=r.list[r.wi],L=w.w.length,nhom=w.of>1?r.list.filter(x=>x.gi===w.gi):[];return line()+`<div class="hd"><h2>${r.step==='redo'?`Chép lại từ ${xg} làm sai`:'Chép từ vựng'}</h2><span class="cnt">Từ ${r.step==='copy'&&w.gi!=null?`${w.gi+1}/${B.words.length}`:`${r.wi+1}/${r.list.length}`}</span></div>
 ${nhom.filter(x=>x.k<w.k).map(x=>`<div class="wf-d"><i aria-hidden="true">✓</i><b>${esc(x.w)}</b><span>${loai(x.p)}</span><em>${esc(x.vi)}</em></div>`).join('')}
 <div class="wc ${w.k?'wf-moi':''}">${pic(w)}<div><div class="en">${esc(w.w)}</div><div class="nghia">${esc(w.vi)}</div><div class="phu"><span class="ipa">${esc(w.ipa)}</span>${loai(w.p)?`<span class="loai">${loai(w.p)}</span>`:''}</div></div><button class="nghe" data-a="hear" aria-label="Nghe">${i('spk')}</button></div>
 <div class="hd"><b>Chép ${w.n} lần</b>${B.mode==='any'?`<span class="seg"><button data-pen="0" class="${r.pen?'':'on'}">Gõ phím</button><button data-pen="1" class="${r.pen?'on':''}">Viết bút</button></span>`:''}</div>
 ${r.pen?PEN.pads(w.w,w.n):`<div class="cells" style="--cw:${Math.max(150,L*17+30)}px;--cw2:${Math.max(120,L*14+26)}px">${Array.from({length:w.n},(_,k)=>{const v=(r.ty[r.wi]||[])[k]||'',ok=same(v,w.w);return `<label class="oc ${ok?'xong':''}"><input data-c="${k}" value="${esc(v)}" class="${ok?'ok':''}" ${ok?'readonly':''} aria-label="Lần ${k+1}" placeholder="${k+1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">${THUONG.o(th,mon(k),ok?1:v.length/L)}</label>`}).join('')}</div>`}${w.k<w.of-1?`<div class="wf-t">Chép xong thì tới: ${nhom.filter(x=>x.k>w.k).map(x=>`<span>${loai(x.p)||'dạng tiếp theo'}</span>`).join('')}</div>`:''}`+skip('Bỏ qua từ này')}
const mon=k=>r.wi*3+k;
/* chế độ viết bút: ô nào viết xong cũng có hình ở góc */
const veBut=vua=>$$('.pk-cell').forEach(c=>{const i=+c.dataset.pki;if(!c.querySelector('.tq'))c.insertAdjacentHTML('beforeend',THUONG.o(th,mon(i),1));const x=c.classList.contains('ink');c.classList.toggle('xong',x);if(vua&&x&&!c.dataset.da)THUONG.no(c,th,mon(i));if(x)c.dataset.da=1;else delete c.dataset.da});
const skip=t=>demo?`<button class="pl" data-a="skip">${t} (chỉ có khi xem thử)</button>`:'';
function game(){const g=B.games[r.gi];if(laChoi(g))return line()+`<div class="hd"><h2>${esc(GAME.ten(th,g.slice(4)-1))}</h2></div><div id="san"></div>`+skip('Bỏ qua game này');const q=r.q[r.qi],ear=`<button class="nghe" data-a="hear" aria-label="Nghe lại">${i('spk')}</button>`;let h='';
 const co=B.words.every(w=>w.im);if(g==='pic'||g==='listen')h=`<div class="ask">${g==='listen'?ear:q.w.im?pic(q.w):`<b>${esc(q.w.vi)}</b>`}</div><div class="o4">${q.o.map((x,k)=>{const ok=x.w===q.w.w;return `<button data-o="${k}" ${q.st?'disabled':''} class="${q.st?(ok?'ok':k===q.pick?'no':'dim'):''}">${g==='pic'?'ABCD'[k]+'. '+esc(x.w):co?pic(x):esc(x.vi)}</button>`}).join('')}</div>`;
 else if(g==='write')h=`<div class="ask">${pic(q.w)}${ear}${q.w.im?'':`<b>${esc(q.w.vi)}</b>`}</div><form class="wf"><input id="wi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${xg} viết từ ở đây" aria-label="Viết từ" ${q.st?'readonly':''} value="${esc(q.val||'')}"><button class="go" ${q.st?'disabled':''}>Chấm</button></form>`;
 else{let n=0;h=`<div class="ask">${pic(q.w)}<b>${esc(q.w.vi)}</b></div><div class="sl">${[...q.w.w].map((c,j)=>{if(c===' ')return '<span class="sp"></span>';if(!q.hole.includes(j))return `<span>${esc(c)}</span>`;const p=q.put[n++];return `<span class="hole ${q.st?(q.st===1?'ok':'no'):''}">${p==null?'':esc(p)}</span>`}).join('')}</div><div class="tl">${q.tiles.map((c,k)=>`<button data-t="${k}" ${q.used.includes(k)||q.st?'disabled':''}>${esc(c)}</button>`).join('')}</div>${q.put.length&&!q.st?'<button class="pl" data-a="undo">Bỏ chữ vừa chọn</button>':''}`}
 if(q.st)h+=q.st===1?`<div class="fb g"><img src="${GOC}giao/img/${T.mas}.svg" alt=""><span>Đúng rồi! ${esc(q.w.w)}: ${esc(q.w.vi)}</span></div>`:`<div class="fb"><img src="${GOC}giao/img/${T.mas}.svg" alt=""><span>Chưa đúng. Từ đúng là <b>${esc(q.w.w)}</b>: ${esc(q.w.vi)}</span><button class="go sm" data-a="next">Câu tiếp</button></div>`;
 return line()+`<div class="hd"><h2>Vòng ${r.gi+1}: ${g==='listen'&&!co?'Nghe, chọn nghĩa':GN[g]}</h2><span class="cnt">Câu ${r.qi+1}/${B.q}</span></div>`+h+(q.st?'':skip('Bỏ qua vòng này'))}
function end(){const W=Object.keys(r.wrong);return `<h1>${esc(T.end)}</h1><p>Giỏi quá, ${esc(B.name)}! ${Xg} làm xong bài cô Uyên giao rồi.</p><div class="kq"><div><b>${CHEP.length}</b>từ đã chép</div>${r.tot?`<div><b>${r.ok}/${r.tot}</b>câu đúng</div>`:''}<div><b>${Math.max(1,Math.round((r.ms||0)/6e4))}</b>phút</div></div>${W.length?`<p>Từ ${xg} cần nhớ thêm: <b>${W.map(esc).join(', ')}</b></p>`:''}<p class="say" id="gui" role="status">${demo?'Khi học sinh làm thật, kết quả tự gửi về cho chị ở đây.':''}</p><button class="pl" data-a="lai">${Xg} muốn làm lại lần nữa</button>`}
function paint(){if(dead)return;const cv=!r;R.classList.toggle('cover',cv);if(choi){choi.stop();choi=null}const dc=!cv&&r.step==='game'&&laChoi(B.games[r.gi]);R.classList.toggle('choi',!!dc);
 if(cv)R.innerHTML=cover();else{const h=r.step==='end'?end():r.step==='game'?game():copy();const s=$('.sheet');if(s&&shown>=0&&!R.dataset.cv){s.className='sheet '+(r.step==='end'?'mid':'');s.innerHTML=h}else R.innerHTML=top()+sheet(h,r.step==='end'?'mid':'')}
 R.dataset.cv=cv?'1':'';grow(cv?1:frac(),cv);
 if(!cv){const f=$('.cells input:not([readonly])')||$('#wi');if(f&&!f.readOnly&&matchMedia('(hover:hover)').matches)f.focus({preventScroll:true});ST.set();if(r.pen)veBut();
 if(dc){const me=r;choi=GAME.mo($('#san'),{th,g:B.games[r.gi].slice(4)-1,q:r.q,i:r.qi,say,hush,ok:SFX.ok,no:SFX.no,
  ans(k,ok){if(r!==me)return;wait=Date.now();r.qi=k+1;r.tot++;if(ok)r.ok++;else{const w=r.q[k].w.w;r.wrong[w]=(r.wrong[w]||0)+1}const b=$('.pg i');if(b)b.style.width=Math.round(frac()*100)+'%';ST.set();bao()},
  done(){if(r!==me||dead)return;choi=null;r.gi++;next()}});if(R===document.body)scrollTo(0,0)}}}
function grow(f,cv){const was=new Set($$('.at.on')),first=shown<0||cv;THEME.set(R,f);if(!first&&!RM())$$('.at.on').forEach(e=>{if(!was.has(e)){e.classList.add('new');setTimeout(()=>e.classList.remove('new'),800)}});shown=cv?-1:f}
const rain=n=>roi(T,n);

/* ---------- luồng làm bài ---------- */
function qs(g){const pool=shuf(B.words),out=[],all=[...new Map([...B.words,...(B.moi||[])].map(x=>[x.w.toLowerCase(),x])).values()];
 const co=B.words.every(w=>w.im);for(let k=0;k<soCau(g);k++){const w=pool[k%pool.length],x=shuf(all.filter(y=>y.w.toLowerCase()!==w.w.toLowerCase()&&(!laChoi(g)||y.vi!==w.vi)&&(g!=='listen'||(co?y.im:y.vi&&y.vi!==w.vi)))),L=[...w.w],lt=L.map((c,j)=>/[a-z]/i.test(c)?j:-1).filter(j=>j>=0),hole=g==='gap'?shuf(lt).slice(0,lt.length>5?2:1).sort((a,b)=>a-b):lt,low=hole.map(j=>L[j].toLowerCase());
 const seen=B.words.map(y=>y.w);const near=[...x.filter(y=>seen.includes(y.w)),...x.filter(y=>!seen.includes(y.w))];
 out.push({w,o:shuf([w,...near.slice(0,3)]),hole,tiles:shuf([...low,...(g==='gap'?shuf([...'aeioultrsnm'].filter(c=>!low.includes(c))).slice(0,4):[])]),put:[],used:[],st:0})}return out}
function start(ngay){PEN.clear();r={step:'copy',wi:0,ty:{},gi:0,qi:0,list:CHEP.map(w=>({...w})),wrong:{},ok:0,tot:0,ms:0,pen:B.mode==='pen'};wait=Date.now();if(ngay===1)return;enter();bao()}
function word(){return r.step==='game'?r.q[r.qi].w:r.list[r.wi]}
function enter(){lock=0;if(r.step==='game'&&laChoi(B.games[r.gi])&&r.qi>=r.q.length){r.gi++;return next()}paint();const c=r.step==='copy'||r.step==='redo';if(c)hien();if(c||['listen','write'].includes(B.games[r.gi])&&r.step==='game')say(word());
 if(c)full()}
/* sang dạng từ mới thì cuộn cho thấy cả thẻ từ lẫn ô chép */
function hien(){if(R!==document.body)return;const w=$('.wc'),o=$('.cells,.pk-pad');if(!w||!o)return;let y=0;for(let e=w;e;e=e.offsetParent)y+=e.offsetTop;const d=y+w.offsetHeight+o.offsetTop-w.offsetTop-w.offsetHeight+Math.min(o.offsetHeight,240);if(y-14<scrollY||d>scrollY+innerHeight)scrollTo({top:Math.max(0,y-14),behavior:RM()?'auto':'smooth'})}
/* mở lại bài đúng lúc từ này đã chép đủ → đi tiếp luôn */
function full(){const w=r.list[r.wi];if(r.pen?PEN.count(w.w,w.n)>=w.n:Array.from({length:w.n}).every((_,k)=>same((r.ty[r.wi]||[])[k]||'',w.w)))done()}
function done(){if(lock||dead)return;lock=1;SFX.ok();rain(12);R.classList.add('vui');setTimeout(()=>R.classList.remove('vui'),950);const me=r;setTimeout(()=>{if(dead||r!==me)return;r.wi++;if(r.wi<r.list.length){enter();bao();return}if(r.step==='redo')return finish();r.gi=0;next()},1000)}
function next(){if(r.gi<B.games.length){r.step='game';r.qi=0;r.q=qs(B.games[r.gi]);enter();return bao()}
 const W=B.words.filter(w=>r.wrong[w.w]);if(W.length&&B.redo){r.step='redo';r.wi=0;r.ty={};PEN.clear();r.list=W.map(w=>({...w,fam:undefined,n:B.redo}));enter();return bao()}finish()}
function finish(){r.step='end';hush();paint();SFX.win();rain(36);bao();window.scrollTo&&R===document.body&&scrollTo(0,0)}
function judge(ok,p){const q=r.q[r.qi],me=r;if(q.st)return;q.st=ok?1:2;q.pick=p;r.tot++;if(ok){r.ok++;SFX.ok();rain(7)}else{r.wrong[q.w.w]=(r.wrong[q.w.w]||0)+1;SFX.no()}paint();if(ok)setTimeout(()=>{if(!dead&&r===me&&r.q[r.qi]===q)nextQ()},1300)}
function nextQ(){r.qi++;if(r.qi>=B.q){r.gi++;return next()}enter()}
const click=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;wait=Date.now();const d=b.dataset,a=d.a;
 if(a==='start'){SFX.ting();if(e.clientX)THUONG.cham(e.clientX,e.clientY,th);nhacLen();return start()}
 if(!r||b.closest('.san'))return;if(e.clientX)THUONG.cham(e.clientX,e.clientY,th);
 if(a==='hear')return say(word());
 if(a==='lai'){r=null;shown=-1;return paint()}
 if(a==='skip'){if(lock)return;if(r.step!=='game')return done();r.gi++;return next()}
 if(a==='next')return nextQ();
 if(a==='undo'){const q=r.q[r.qi];q.used.pop();q.put.pop();return paint()}
 if(d.pen){r.pen=d.pen==='1';paint();return full()}
 if(d.o){const q=r.q[r.qi];return judge(q.o[d.o].w===q.w.w,+d.o)}
 if(d.t){const q=r.q[r.qi];if(q.st||q.used.includes(+d.t))return;q.used.push(+d.t);q.put.push(q.tiles[d.t]);if(q.put.length===q.hole.length)return judge(q.hole.every((j,n)=>q.w.w[j].toLowerCase()===q.put[n]));SFX.tap();return paint()}};
const input=e=>{const t=e.target;if(!t.dataset.c||!r)return;wait=Date.now();const w=r.list[r.wi],a=r.ty[r.wi]||(r.ty[r.wi]=[]);a[t.dataset.c]=t.value;const oc=t.closest('.oc'),dn=w.w.toLowerCase().startsWith(t.value.toLowerCase());if(oc)oc.querySelector('.tq').style.setProperty('--f',dn?t.value.length/w.w.length:0);if(t.value&&dn)THUONG.keu('go');t.classList.toggle('no',!w.w.toLowerCase().replace(/[’‘]/g,"'").startsWith(t.value.replace(/[’‘]/g,"'").toLowerCase()));
 if(same(t.value,w.w)){t.classList.remove('no');t.classList.add('ok');t.readOnly=true;if(oc){oc.classList.add('xong');THUONG.no(oc,th,mon(+t.dataset.c))}const left=$$('.cells input:not([readonly])');if(!left.length)return done();left[0].focus();ST.set()}};
const submit=e=>{e.preventDefault();if(e.target.closest('.san'))return;if(!r||r.step!=='game')return;const q=r.q[r.qi];q.val=$('#wi').value;if(q.val.trim())judge(same(q.val,q.w.w))};
const thaChan=chan(R,xg,1);
R.addEventListener('click',click);R.addEventListener('input',input);R.addEventListener('submit',submit);
PEN.onfull=()=>{if(r&&(r.step==='copy'||r.step==='redo'))done()};PEN.onbox=()=>{wait=Date.now();veBut(1)};
if(r)enter();else if(o.vao){/* xem thử: vào thẳng vòng luyện, không cần chép */start(1);r.wi=CHEP.length;next()}else paint();
return {get r(){return r},frac,jump(f){/* chỉ dùng cho bản demo */grow(f,0);const b=$('.pg i');if(b)b.style.width=Math.round(f*100)+'%'},word,
 stop(){dead=1;if(choi)choi.stop();hush();thaChan();clearInterval(tick);R.removeEventListener('click',click);R.removeEventListener('input',input);R.removeEventListener('submit',submit)}}}
/* ---------- giao một phần bài có sẵn: mở bài trong khung, chỉ để lại đúng phần được giao ---------- */
/* nút nhảy qua phần kế bên, kiểu “◀ II” “IV ▶” */
const KE=/^◀\s*\S{1,6}$|^\S{1,6}\s*▶$/;
const CAM=/Chưa gọi ai|^👆 Chọn|^👤|^🤖|^[🎲👆]$|Hiện nghĩa \(GV\)|Random|Chọn HS|Gọi tên|Đáp án|DS lớp|Bảng điểm|Trang chủ|Kết thúc bài|^\W*(Key|Điểm|Lớp|Home|Lớp & điểm)\W*$|🏠|🔑|👩‍🏫/iu;
function phan(o){
 const R=o.root,B=o.bai,T=THEME[B.th]||THEME.bien,[xg,Xg]=xh(B),K='pu-giao-'+B.id;let ms=0,moc=Date.now(),t=0;R.className='be cover';R.dataset.nh=T.nh;R.style.cssText=T.css;
 const xongRoi=()=>{let d={};try{d=JSON.parse(localStorage.getItem(K))||{}}catch(e){}return d.upd===B.upd&&d.xong};
 const cover=(x)=>{R.className='be cover';R.innerHTML=T.svg()+`<div class="sheet mid">${x?`<h1>${esc(T.end)}</h1><p>Giỏi quá, ${esc(B.name)}! ${Xg} làm xong bài cô Uyên giao rồi.</p><p class="say" id="gui" role="status"></p><button class="pl" data-a="start">Mở lại bài</button>`:`<p>Bài tập cô Uyên giao cho</p><h1>${esc(B.name)}</h1>${B.note?`<p class="say">${esc(B.note)}</p>`:''}<div class="tags"><span>${esc(B.ten)}</span>${B.phan?`<span>${esc(B.phan.t)}</span>`:''}${DD(B.due)?`<span>Hạn ${DD(B.due)}</span>`:''}</div><button class="go" data-a="start">Bắt đầu</button>`}</div>`;THEME.set(R,1)};
 const min=()=>Math.max(1,Math.round(ms/6e4));
 const diem=()=>{try{const s=R.querySelector('iframe').contentWindow.PU_GETSCORE();if(s&&s.tong)return{ok:+s.dung||0,tot:s.chua!=null?Math.max(+s.dung||0,s.tong-s.chua):+s.tong}}catch(e){}return{ok:0,tot:0}};
 const gui=(x,p)=>o.bao&&o.bao(Object.assign({p,xong:x,min:min(),sai:{},chep:0},diem()));
 function mo(){const u=new URL(B.path,GOC),dir=/\/$|index\.html$/.test(u.pathname)?u.pathname.replace(/index\.html$/,''):null,duoc=p=>p===u.pathname||(dir&&p.startsWith(dir))||(/-world\//.test(u.pathname)&&/\/bai\/starters-world\//.test(p));
  window.PU_GIAO={id:B.les,name:B.name,cls:B.name+' · '+B.id};R.className='be';
  R.innerHTML=`<div class="khung"><header><b>Bài của ${esc(B.name)}${B.phan?' · '+esc(B.phan.t):''}</b><button class="go sm" data-a="nop">${Xg} làm xong</button></header><iframe title="${esc(B.ten)}" allow="microphone; autoplay; fullscreen" allowfullscreen></iframe></div>`;
  const f=R.querySelector('iframe');f.onload=()=>{let d;try{d=f.contentDocument;if(!duoc(f.contentWindow.location.pathname)){f.src=u.href;return}}catch(e){f.src=u.href;return}
   const F=B.phan,at=F&&['tab','sec','view'].includes(F.a)?`,button[data-${F.a}]`:'',a2=F&&['tab','sec','view'].includes(F.a2)?`,button[data-${F.a2}]`:'';
   const st=d.createElement('style');st.textContent=(F&&F.b?F.h+'{display:none!important}':F&&u.pathname===f.contentWindow.location.pathname?`${F.s}${F.s2&&F.k2!=null?','+F.s2:''}${at}${F.k2!=null?a2:''}{display:none!important}`:'')+'.gb-an{display:none!important}';d.head.appendChild(st);
   chan(d,xg,0);
   d.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(h[0]==='#')return;let p='';try{p=new URL(a.href).pathname}catch(x){}if(!duoc(p)||a.target==='_blank'){e.preventDefault();e.stopPropagation()}},true);
   const bam=(s,a,k)=>{const c=d.querySelector(s);if(!c)return 0;const L=[...c.querySelectorAll('button')],b=a?L.find(x=>x.dataset[a]===String(k)):L[k];if(!b)return 0;b.click();return 1};
   let buoc=F?F.b?10:0:2;clearInterval(t);t=setInterval(()=>{if(!f.isConnected||f.contentDocument!==d)return clearInterval(t);
    if(buoc>9){const b=!d.querySelector('.pu-ov')&&d.querySelector(F.b[buoc-10]);if(b){b.dispatchEvent(new (d.defaultView.MouseEvent)('click',{bubbles:true}));buoc=buoc-9<F.b.length?buoc+1:2}}
    else if(buoc===0&&d.querySelector(F.s+' button')&&!d.querySelector('.pu-ov')&&bam(F.s,F.a,F.k))buoc=F.k2!=null?1:2;else if(buoc===1&&bam(F.s2,F.a2,F.k2))buoc=2;
    d.querySelectorAll('button:not(.gb-an),a:not(.gb-an)').forEach(b=>{const x=b.textContent.trim();if(x.length<40&&(CAM.test(x)||F&&KE.test(x)))b.classList.add('gb-an')});
    const n=Date.now();if(!document.hidden)ms+=Math.min(1000,n-moc);moc=n},300)};
  f.src=u.href;gui(false,10)}
 R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(a==='start'){SFX.ting();moc=Date.now();mo()}
  if(a==='nop'){const h=document.createElement('div');h.className='hoi';h.innerHTML=`<div><h2>${Xg} làm xong hết chưa?</h2><p style="margin:0">Bấm nộp thì cô Uyên sẽ nhận được bài của ${xg}.</p><button class="go" data-a="chac">Nộp cho cô</button><button class="pl" data-a="chua">${Xg} làm tiếp</button></div>`;R.appendChild(h)}
  if(a==='chua')b.closest('.hoi').remove();
  if(a==='chac'){const d=[diem()];clearInterval(t);if(!o.demo)try{localStorage.setItem(K,JSON.stringify({upd:B.upd,xong:1}))}catch(x){}const k=Object.assign({p:100,xong:true,min:min(),sai:{},chep:0},d[0]);cover(1);if(o.bao)o.bao(k);if(o.demo)R.querySelector('#gui').textContent='Khi học sinh làm thật, kết quả tự gửi về cho chị ở đây.';SFX.win()}});
 cover(!o.demo&&xongRoi());return{stop(){clearInterval(t)}}}
window.GB={run,phan,shuf,pic,same,rain:roi,esc,DD,SFX,GN,GOC,say,hush,chan};
}
