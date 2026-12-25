/* BẮT CÓC WORD FORM – game lớp học kinh dị vui (Ms.Uyên).
   Luồng: chuẩn bị (danh sách lớp, hang ổ, luật) → sân (cả lớp túm tụm) → hồn ma dẫn 1 bạn đi → hang ổ (hỏi dạng từ, cô bấm ✓ / ✗) → sân … → tổng kết.
   Dữ liệu: window.BC_DATA (g9u7.js). Danh sách lớp lấy từ cổng vào bài của web (localStorage pu-roster…). */
(function(){
const D=window.BC_DATA;
/* lớp đang học (cổng vào bài của pu-kit) → mỗi lớp 1 ván riêng, điểm thưởng cộng về đúng bảng điểm của bài */
let SES=null;try{SES=JSON.parse(sessionStorage.getItem('pu-session')||'null')}catch(e){}if(!SES||SES.mode!=='group'||!SES.cls||!SES.roster)SES=null;
const KEY='pu-batcoc-'+D.id+(SES?'-'+SES.cls:''),LKEY=SES&&D.lesson?'pu-'+D.lesson+'-group-'+SES.cls:null;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),pick=a=>a[Math.random()*a.length|0],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const app=$('#app');

/* ================= TỪ ================= */
const CELL=['','v','n','p','a','r'],POS={v:'động từ',n:'danh từ',p:'danh từ chỉ người',a:'tính từ',r:'trạng từ'},POSS={v:'v',n:'n',p:'n · người',a:'adj',r:'adv'},
 ASK={v:['Give me the VERB!','Đưa ta ĐỘNG TỪ!'],n:['Give me the NOUN!','Đưa ta DANH TỪ!'],p:['Give me the noun for a PERSON!','Đưa ta DANH TỪ CHỈ NGƯỜI!'],a:['Give me the ADJECTIVE!','Đưa ta TÍNH TỪ!'],r:['Give me the ADVERB!','Đưa ta TRẠNG TỪ!'],o:['Give me the OPPOSITE!','Đưa ta TỪ TRÁI NGHĨA!'],f:['Give me the WHOLE word family!','Đọc hết CẢ HỌ TỪ cho ta!']};
const FAM=D.fam.map(r=>{const c={};r.slice(1).forEach((x,i)=>{const L=[];if(x!=='−'){const t=x.split(/\s*(·|≠)\s*/);for(let k=0;k<t.length;k+=2){const raw=t[k],w=raw.replace(/\s*\(.*?\)/g,'').trim();
  L.push({w,opp:k>0&&t[k-1]==='≠',note:/\(.*[^\x00-\x7f].*\)/.test(raw),m:D.wfm[raw+'@'+(i+1)]||D.wfm[raw]||D.wfm[w]||''})}}c[CELL[i+1]]=L});return{root:r[0],c}});
/* mọi câu hỏi có thể: [họ từ, dạng cần tìm] */
function mkQs(){const out=[];FAM.forEach((f,i)=>{if(S.set.fams&&!S.set.fams.includes(i))return;
 if(S.set.mode!=='all')for(const t of ['v','n','p','a','r','o']){if(givens(i,t).length)out.push([i,t])}
 if(S.set.mode!=='one')out.push([i,'f'])});return out}
function answers(i,t){const c=FAM[i].c;if(t==='o'){const L=[];for(const k of CELL.slice(1))c[k].forEach(x=>{if(x.opp)L.push(Object.assign({k},x))});return L}
 return (c[t]||[]).filter(x=>!x.note&&!x.opp)}
function givens(i,t){const f=FAM[i],A=answers(i,t);if(!A.length)return[];
 if(t==='o'){const L=[];for(const k of CELL.slice(1))f.c[k].forEach((x,n)=>{if(x.opp)L.push(f.c[k][n-1].w)});return L}
 const no=new Set(A.map(x=>x.w)),L=[];if(!no.has(f.root))L.push(f.root,f.root);
 for(const k of CELL.slice(1))if(k!==t&&f.c[k][0]&&!f.c[k][0].note&&!no.has(f.c[k][0].w))L.push(f.c[k][0].w);return L}
function posOf(i,w){const p=CELL.slice(1).filter(k=>FAM[i].c[k].some(x=>x.w===w&&!x.note)).map(k=>POSS[k]);return p.length?p.join(' / '):(w==='year'?'n':'')}
function nextQ(){if(!S.bag||!S.bag.length)S.bag=shuf(mkQs());let k=S.bag.findIndex(q=>!(S.recent||[]).includes(q[0]));if(k<0)k=0;const[i,t]=S.bag.splice(k,1)[0];S.recent=[i].concat(S.recent||[]).slice(0,3);
 const w=t==='f'?FAM[i].root:pick(givens(i,t));let A=t==='f'?[]:answers(i,t);
 if(t==='o'){for(const c of CELL.slice(1)){const L=FAM[i].c[c],n=L.findIndex(x=>x.w===w);if(n>=0&&L[n+1]&&L[n+1].opp){A=[L[n+1]];break}}}
 return{i,t,w,pos:posOf(i,w),a:A.map(x=>({w:x.w,m:x.m}))}}

/* ================= NAM / NỮ + NHÂN VẬT ================= */
const strip=s=>s.toLowerCase().normalize('NFC').trim();
const NU=new Set('uyên hương hân linh trang thảo my mỹ ngọc nhi vy vi quỳnh trâm trinh thuỷ thủy thuý thúy loan lan hoa hồng hạnh hiền huyền hằng hà nga ngân như nhung nguyệt oanh phượng phụng quyên sương thơ thư thuỳ thùy thương tiên trúc tuyết vân xuân yến ánh diễm diệp diệu dung duyên giang châu chi cúc đào đoan hoài khuê kiều lam lê liên ly mai mẫn miên na nghi nương tâm thanh thi thoa trà uyển đan cát bích băng hiếu-nữ gấm kim khánh-nữ trân tú-nữ nhã vịnh yên ân-nữ ruby anna lisa lucy mary rose jenny emma lily sophia bella julia sara sarah alice hannah mia amy daisy jane kate nancy helen anh thy như-ý ý an-nữ nhiên hảo xoan mận lài thắm thu hậu-nữ lài phương di'.split(' '));
const NAM=new Set('quân tường khôi hùng dũng cường tuấn minh nam long phong phúc phát đạt đức duy khoa khang huy hoàng hiếu hải hào hưng kiên kiệt lâm lộc luân mạnh nghĩa nguyên nhân nhật phú quang quốc quý sang sơn tài tân thái thắng thành thiên thiện thịnh thông tiến tín toàn trí triết trọng trung trường tú tùng vinh vũ vương việt bách bảo bình chiến chính công cương danh điền đăng đông giáp hậu hiển hoà hòa huân khải khánh khiêm khương lợi lực nghị ninh phước sỹ sĩ tấn thạch thuận tính tiệp trình trực văn vỹ vĩ ân an kha tom peter john david nick jack ben leo max tony bill sam kevin dũ quyết sinh dương'.split(' '));
function guessG(n){const p=strip(n).split(/\s+/);if(p.includes('thị'))return'f';if(p.length>2&&p.includes('văn'))return'm';const l=p[p.length-1],m=p[p.length-2]||'';
 if(['anh','phương','thanh','an','tú','khánh','ân','bảo','minh','ngọc','thiên','châu','giang','hà','kim','hiếu','tâm','xuân','dương','nguyên','lâm','lam'].includes(l)){ /* tên dùng cho cả hai → xem chữ lót */
  if(/^(cẩm|ngọc|quỳnh|phương|lan|vân|mai|trâm|kim|diệu|bảo-?|thuỳ|thùy|hồng|mỹ|hoài|trúc|tú|uyên|hà|minh-?|ái|nhã|thiên-?|cát|thảo|tường|kỳ|châu|quế)$/.test(m)&&!(m==='tú'&&l==='anh'&&false))return'f';
  if(/^(đức|tuấn|hoàng|việt|quốc|nhật|duy|quang|thế|hữu|văn|gia|trung|đình|công|hải|xuân|chí|thành|minh|thiên|bảo)$/.test(m))return'm'}
 if(NU.has(l)&&!NAM.has(l))return'f';if(NAM.has(l)&&!NU.has(l))return'm';return NU.has(l)?'f':'m'}
const TOPC=['#ffd23f','#5bc0eb','#ff8fb3','#3fb68b','#ff8a2b','#b48cf2','#e8453c','#3567c9','#ffffff','#7a9a5a'];
const HM=['boy','messy','curtain','side','spiky','bowl'],HF=['long','bob','pony','pig','braids','wavy','bun','curly'],TM=['tee','stripe','hoodie','polo','jacket','track','sweater','blazer','overall','vest'],TF=['heart','cardigan','sailor','stripe','sweater','overall','tee','hoodie','blazer','jacket'];
/* mỗi bạn 1 dáng: kiểu tóc + kiểu áo + màu áo không trùng nhau trong lớp */
function mkLook(g,used){for(let t=0;t<400;t++){const f=g==='f';const o={skin:pick(['#ffe2cc','#ffe2cc','#f8d1b0','#e8b48c']),hair:pick(f?HF:HM),hairC:pick(['#1f1a17','#1f1a17','#4a3326','#8a5a32']),top:pick(f?TF:TM),topC:pick(TOPC),bottom:pick(f?['skirt','dress','jeans','shorts']:['pants','jeans','shorts']),pantsC:pick(['#3d5a98','#8a5a32','#c9a27a','#7a9a5a','#b48cf2','#e8453c']),shoe:pick(['#ffffff','#e8453c','#ffd23f','#3567c9']),hat:'',hatC:pick(TOPC),acc:[]};
  o.top2=o.topC==='#ffffff'?pick(['#e8453c','#3567c9','#3fb68b']):'#ffffff';if(o.bottom==='dress'){o.pantsC=o.topC}
  if(Math.random()<.3)o.hat=pick(f?['bow','band','beret','bucket']:['cap','beanie','bucket','newsboy']);if(Math.random()<.28)o.acc.push('glasses');if(f&&Math.random()<.4)o.acc.push(pick(['earring','clip','necklace']));if(Math.random()<.2)o.acc.push('backpack');
  const a=o.hair+o.topC,b=o.top+o.topC,c=o.hair+o.top;if(t<300&&(used.has(a)||used.has(b)||used.has(c)))continue;used.add(a);used.add(b);used.add(c);return o}}
function usedSet(ex){const u=new Set();S.kids.forEach(k=>{if(k!==ex){const o=k.look;u.add(o.hair+o.topC);u.add(o.top+o.topC);u.add(o.hair+o.top)}});return u}
const av=(k,face)=>GZ.url(Object.assign({},k.look,{face:face||'ok'}),'full');
const TEACH=GZ.url({hair:'long',hairC:'#4a3326',top:'blazer',topC:'#8f0500',top2:'#ffc928',bottom:'skirt',pantsC:'#1f1a17',face:'wink',acc:['glasses','earring']},'bust');

/* ================= TRẠNG THÁI ================= */
const PL={house:{n:'Nhà hoang',v:'Ma Nữ Áo Trắng',rate:.95,rev:.5,bgm:'ghost'},forest:{n:'Rừng ma',v:'Phù Thuỷ Mũi Dài',rate:1.1,rev:.22,bgm:'forest'},ship:{n:'Tàu cướp biển',v:'Thuyền Trưởng Xương',rate:.82,rev:.28,bgm:'forest'}};
const DEF={place:'house',pen:'all',start:100,turns:2,time:20,mode:'one',fams:null,award:'2'};
let S=LS.get(KEY,null)||{scr:'setup',kids:[],set:{},loot:0,n:0};S.set=Object.assign({},DEF,S.set);
const save=()=>LS.set(KEY,S);
let busy=false,timer=null;
const here=()=>S.kids.filter(k=>k.here),total=()=>S.set.turns?here().length*S.set.turns:0;
function addKid(n,g){n=String(n).replace(/^\s*\d+[.)\-]\s*/,'').replace(/\s+/g,' ').trim();if(!n||S.kids.some(k=>strip(k.n)===strip(n)))return false;const gg=g||guessG(n);S.kids.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),n,g:gg,look:mkLook(gg,usedSet()),coins:+S.set.start,calls:0,ok:0,bad:0,here:true,miss:[]});return true}
function siteRoster(){return SES&&SES.roster.length?SES.roster:LS.get('pu-roster',[])}
/* bạn thêm trong game (đi trễ…) → ghi luôn vào danh sách lớp của web */
function syncRoster(){if(!SES)return;const have=new Set(SES.roster.map(strip)),more=S.kids.filter(k=>!have.has(strip(k.n))).map(k=>k.n);if(!more.length)return;SES.roster=SES.roster.concat(more);try{sessionStorage.setItem('pu-session',JSON.stringify(SES))}catch(e){}LS.set('pu-roster-'+SES.cls,SES.roster);LS.set('pu-roster',SES.roster)}
const winners=()=>{const K=S.kids.filter(k=>k.here||k.calls),mx=Math.max(0,...K.map(k=>k.coins));return mx>0?K.filter(k=>k.coins===mx):[]};
/* cộng điểm thưởng vào bảng điểm của bài: đổi +2/+3 hay sửa xu rồi bấm lại thì chỉ bù phần chênh, không cộng đôi */
function due(){const w=/^\d+$/.test(S.set.award)?+S.set.award:0,o={};winners().forEach(k=>o[k.n]=w);return o}
const paidUp=()=>{const d=due(),p=S.paid||{};return[...new Set(Object.keys(d).concat(Object.keys(p)))].every(n=>(d[n]||0)===(p[n]||0))};
function pay(){if(!LKEY)return;syncRoster();const L=LS.get(LKEY,{}),d=due(),p=S.paid||{};L.pts=L.pts||{};new Set(Object.keys(d).concat(Object.keys(p))).forEach(n=>{const x=(d[n]||0)-(p[n]||0);if(x)L.pts[n]=Math.max(0,(L.pts[n]||0)+x)});L.upd=Date.now();LS.set(LKEY,L);S.paid=d}

/* ================= ÂM THANH ================= */
let ac,out,rev,mute=false;const BUF={};
function AC(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();out=ac.createGain();out.connect(ac.destination);rev=ac.createConvolver();const n=ac.sampleRate*1.8,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)}rev.buffer=b;rev.connect(out)}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,t,d,type,v,f2){const a=AC();if(!a||mute)return;const o=a.createOscillator(),g=a.createGain(),T=a.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(.0001,T);g.gain.linearRampToValueAtTime(v||.2,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(out);const r=a.createGain();r.gain.value=.3;g.connect(r);r.connect(rev);o.start(T);o.stop(T+d+.05)}
function noise(t,d,f,v,f2){const a=AC();if(!a||mute)return;const n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;const l=a.createBiquadFilter(),g=a.createGain(),T=a.currentTime+t;l.type='lowpass';l.frequency.setValueAtTime(f,T);if(f2)l.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);s.connect(l);l.connect(g);g.connect(out);s.start(T)}
const fx={tap(){tone(520,0,.08,'triangle',.18)},tick(i){tone(300+i*14,0,.07,'square',.09)},heart(){tone(62,0,.18,'sine',.6,40);tone(58,.2,.2,'sine',.5,38)},
 thunder(){noise(0,1.8,900,.7,60);noise(.1,.25,3000,.4,400)},whoosh(){noise(0,.6,300,.35,2600);tone(300,0,1.1,'sine',.16,760);tone(760,.5,.9,'sine',.12,240)},
 slam(){noise(0,.4,500,.8,60);tone(110,0,.7,'sawtooth',.25,45);tone(156,0,.7,'sawtooth',.18,64)},creak(){for(let i=0;i<9;i++)tone(180+i*22+(i%2)*30,i*.07,.08,'sawtooth',.06)},
 clank(){[0,.12,.26].forEach((t,i)=>{tone(900+i*170,t,.22,'square',.05);tone(1430+i*90,t,.3,'triangle',.09)})},
 coins(){for(let i=0;i<12;i++){tone(1500+Math.random()*900,i*.07,.16,'triangle',.13);tone(2600+Math.random()*700,i*.07+.02,.1,'sine',.07)}},
 ok(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.35,'triangle',.24));for(let i=0;i<6;i++)noise(.5+i*.09,.07,5200,.18)},no(){tone(330,0,.3,'sawtooth',.2,220);tone(247,.28,.3,'sawtooth',.2,165);tone(175,.56,.8,'sawtooth',.22,70)},
 gong(){tone(98,0,2,'sine',.5);tone(147,0,1.6,'triangle',.25);tone(233,0,1.2,'sine',.15)},win(){[392,523,659,784,659,784,1047].forEach((f,i)=>tone(f,i*.13,.4,'triangle',.24));for(let i=0;i<14;i++)noise(.8+i*.06,.06,5600,.16)}};
let cur=null,vtok=0;
function stopV(){vtok++;if(cur){try{cur.stop()}catch(e){}cur=null}document.body.classList.remove('talk')}
async function clip(url,o){o=o||{};const a=AC();if(!a)return;const tk=vtok;try{if(!BUF[url]){let ab;const em=window.BC_AUD&&BC_AUD[url]; /* bản demo nhúng sẵn giọng */if(em)ab=Uint8Array.from(atob(em),c=>c.charCodeAt(0)).buffer;else{const r=await fetch(url);if(!r.ok)throw 0;ab=await r.arrayBuffer()}BUF[url]=await a.decodeAudioData(ab)}}catch(e){return}
 if(tk!==vtok)return;return new Promise(res=>{const s=a.createBufferSource();s.buffer=BUF[url];s.playbackRate.value=o.rate||1;const g=a.createGain();g.gain.value=1.15;s.connect(g);g.connect(out);if(o.rev){const r=a.createGain();r.gain.value=o.rev;g.connect(r);r.connect(rev)}
  cur=s;if(o.talk)document.body.classList.add('talk');s.onended=()=>{if(cur===s)cur=null;document.body.classList.remove('talk');res()};s.start();setTimeout(res,(s.buffer.duration/(o.rate||1)+1)*1000)})}
const hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const vil=k=>{const p=PL[S.set.place];return clip('voice/'+k+'.mp3',{rate:p.rate,rev:p.rev,talk:1})};
const word=(w,t)=>clip(D.audio+hsh(w)+'.mp3',{talk:t});
async function seq(L){stopV();const tk=vtok;duck(1);for(const f of L){if(tk!==vtok)return;await f()}if(tk===vtok)duck(0)}
const duck=x=>{try{SW_BGM.setDuck(!!x)}catch(e){}};
const bgm=()=>{try{SW_BGM.play(PL[S.set.place].bgm)}catch(e){}};

/* ================= KHUNG CHUNG ================= */
const place=w=>{const k=S.set.place+w;if($('#bg').dataset.k!==k){$('#bg').dataset.k=k;$('#bg').innerHTML=BA.scene(S.set.place,w)}};
function topbar(){const p=S.scr!=='setup',t=total();
 $('#top').innerHTML=`<div class="goth ttl">Bắt Cóc Word Form<small>${esc(D.title)}${SES?' · '+esc(SES.cls):''}${p&&S.scr!=='end'?` · Lượt ${Math.min(S.n+(S.scr==='cell'&&!S.cur.res?1:0),t||1e9)}${t?' / '+t:''}`:''}</small></div>
 ${p?`<div class="b loot" title="Xu bọn cướp đã lấy">${BA.chest}<span>${S.loot} xu</span></div><button class="b" data-a="class">👥 Danh sách & xu</button>`:''}
 <button class="b" data-a="key">📜 Đáp án</button>${p&&S.scr!=='end'?'<button class="b" data-a="end">🏁 Kết thúc</button>':''}
 <button class="b" id="bBgm" data-a="bgm" title="Nhạc nền">🎵</button><button class="b" data-a="z-" aria-label="Giảm cỡ chữ">A−</button><b style="color:#fff">${Math.round(Z*100)}%</b><button class="b" data-a="z+" aria-label="Tăng cỡ chữ">A+</button><button class="b" data-a="fs" title="Toàn màn hình">⛶</button>${window.BC_NOBACK?'':`<a class="b" href="${esc(D.back)}" title="Về bài học" style="text-decoration:none;color:inherit">🏠</a>`}`;
 document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px')}
let Z=LS.get('bc-zoom',1);const setZ=z=>{Z=Math.max(.7,Math.min(2.1,Math.round(z*10)/10));LS.set('bc-zoom',Z);document.documentElement.style.setProperty('--z',Z);render()};
function toast(t){const o=$('#toast');o&&o.remove();const d=document.createElement('div');d.id='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function render(){clearInterval(timer);topbar();({setup:rSetup,yard:rYard,cell:rCell,end:rEnd})[S.scr]();save()}

/* ---------- CHUẨN BỊ ---------- */
const seg=(k,L)=>`<div class="seg">${L.map(([v,t])=>`<button data-set="${k}" data-v="${v}" class="${String(S.set[k])===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
function rSetup(){place('out');const cls=LS.get('pu-classes',[]).filter(c=>LS.get('pu-roster-'+c,null));
 app.innerHTML=`<div class="setup"><div class="hero"><span class="g">${BA.ghost()}</span><div><h1>Bắt Cóc Word Form</h1><p>Đêm nay có kẻ rình bắt cả lớp… Trả lời đúng dạng từ thì giữ được túi xu!</p></div>${BA.villain(S.set.place,'joy')}</div>
 <section class="box card"><h2>1. Hôm nay ai đi học? <small>${here().length} bạn vào game${S.kids.length>here().length?` · ${S.kids.length-here().length} vắng`:''}</small></h2>
 <textarea id="names" placeholder="Gõ hoặc dán tên học sinh, mỗi bạn một dòng (hoặc cách nhau bằng dấu phẩy)"></textarea>
 <div class="row" style="margin-top:.6rem"><button class="b grn" data-a="add">＋ Thêm vào lớp</button>${siteRoster().length?'<button class="b gold" data-a="site">📋 Lấy danh sách lớp đang học</button>':''}${cls.map(c=>`<button class="b" data-cls="${esc(c)}">📋 ${esc(c)}</button>`).join('')}${S.kids.length?`<button class="b" data-a="wipe">🗑 Xoá hết</button>`:'<button class="b" data-a="demo">🎭 Tên mẫu để chơi thử</button>'}</div>
 ${S.kids.length?`<div class="names">${S.kids.map(k=>`<div class="kidc ${k.here?'':'off'}" data-id="${k.id}"><img src="${av(k,k.here?'wow':'shy')}" alt=""><b>${esc(k.n)}</b><div class="mini"><button data-k="g" class="${k.g==='f'?'nu':'nam'}" title="Bấm để đổi nam / nữ">${k.g==='f'?'Nữ':'Nam'}</button><button data-k="look" title="Đổi trang phục">👕</button><button data-k="here" title="Vắng / có mặt">${k.here?'✓':'vắng'}</button><button data-k="del" title="Xoá khỏi danh sách">✕</button></div></div>`).join('')}</div><p style="margin:.7rem 0 0">Máy đoán nam / nữ theo tên, tên nào đoán nhầm chị bấm nút <b>Nam / Nữ</b> để đổi. 👕 đổi trang phục.</p>`:''}</section>
 <section class="box card"><h2>2. Bị bắt về đâu?</h2><div class="places">${Object.entries(PL).map(([k,p])=>`<button class="place ${S.set.place===k?'on':''}" data-set="place" data-v="${k}">${BA.scene(k,'out')}<div class="v">${BA.villain(k,'evil')}</div><span>${p.n} · ${p.v}</span></button>`).join('')}</div></section>
 <section class="box card"><h2>3. Luật chơi</h2><div class="rules">
 <div><b>Trả lời sai thì</b>${seg('pen',[['all','Mất hết xu'],['50','Mất 50 xu'],['20','Mất 20 xu']])}</div>
 <div><b>Mỗi bạn bắt đầu với</b>${seg('start',[[100,'100 xu'],[200,'200 xu']])}</div>
 <div><b>Mỗi bạn bị bắt</b>${seg('turns',[[1,'1 lần'],[2,'2 lần'],[3,'3 lần'],[0,'Đến khi cô dừng']])}</div>
 <div><b>Thời gian suy nghĩ</b>${seg('time',[[10,'10 giây'],[20,'20 giây'],[30,'30 giây'],[0,'Không giới hạn']])}</div>
 <div><b>Bọn cướp hỏi</b>${seg('mode',[['one','1 dạng từ'],['mix','Trộn cả hai'],['all','Cả họ từ']])}</div>
 <div><b>Thưởng bạn giữ nhiều xu nhất</b>${seg('award',[['2','+2 điểm'],['3','+3 điểm'],['x50','+50 xu']])}</div></div>
 <details style="margin-top:1rem"><summary style="font-weight:800;cursor:pointer">Chọn từ sẽ hỏi (${S.set.fams?S.set.fams.length:FAM.length} / ${FAM.length} họ từ)</summary><div class="seg" style="margin-top:.6rem"><button data-a="fall">Chọn hết</button>${FAM.map((f,i)=>`<button data-fam="${i}" class="${!S.set.fams||S.set.fams.includes(i)?'on':''}">${f.root}</button>`).join('')}</div></details></section></div>
 <div class="go"><button class="b red big" data-a="start" ${here().length?'':'disabled'}>${here().length?'Vào game':'Nhập tên học sinh trước nhé'}</button></div>`}

/* ---------- SÂN: CẢ LỚP TÚM TỤM ---------- */
const FEAR=['wow','sad','wow','sad','sad'];
function rYard(){place('out');const K=here();const left=S.set.turns?K.filter(k=>k.calls<S.set.turns).length:K.length;
 app.innerHTML=`<div class="yard"><div class="hint box">${left?(S.n?'Cả lớp vẫn đang run… Ai là người tiếp theo?':'Cả lớp túm tụm lại vì nghe tiếng động lạ…'):'Hết lượt rồi! Đếm xu thôi.'}</div>
 ${K.map((k,i)=>`<button class="kid ${k.coins?'':'poor'} ${S.set.turns&&k.calls>=S.set.turns?'done':''}" data-kid="${k.id}" title="Bấm để bắt thẳng bạn này"><img src="${av(k,k.coins?FEAR[i%5]:'sad')}" alt="" style="--d:-${(i*7%10)/20}s"><span class="tag">${esc(k.n)}<i>${k.coins}</i></span></button>`).join('')}
 <div class="yb">${left?`<button class="b red big" data-a="hunt">👻 Bắt cóc!</button>`:`<button class="b gold big" data-a="end!">🏆 Xem ai giữ nhiều xu nhất</button>`}</div></div>`;huddle()}
function huddle(){const y=$('.yard');if(!y)return;const E=[...y.querySelectorAll('.kid')],n=E.length,W=y.clientWidth,H=y.clientHeight;if(!n)return;
 const rows=n<=5?1:n<=13?2:n<=24?3:4;const per=[];let r=n;for(let i=0;i<rows;i++){const c=Math.ceil(r/(rows-i));per.push(c);r-=c}
 const maxc=Math.max(...per),top=(y.querySelector('.hint').offsetHeight||40)+16,avail=H-90-top; /* chừa nút dưới + khung chữ trên */
 const kh=Math.min(avail/(1+.52*(rows-1))-34,H*.46,(W*.96/maxc)/.5),dy=kh*.52+14;
 const cw=Math.min(kh*(n>16?.95:n>8?.68:.62),W*.96/maxc);let e=0;y.classList.toggle('dense',cw<150*Math.min(Z,1.4));
 /* cỡ chữ bảng tên: to nhất có thể mà không cắt tên */
 const tags=[...y.querySelectorAll('.tag')];let tf=Math.min(22,Math.max(15,cw*.13))*Math.min(Z,1.5);y.style.setProperty('--tf',tf+'px');const mw=Math.max(...tags.map(t=>t.offsetWidth));if(mw>cw*1.02)y.style.setProperty('--tf',Math.max(9,tf*cw*1.02/mw)+'px');
 for(let i=0;i<rows;i++)for(let c=0;c<per[i];c++){const el=E[e++],x=W/2+(c-(per[i]-1)/2)*cw+(i%2?cw*.12:-cw*.12)*(rows>1?1:0);const jy=((c*37+i*11)%5-2)*kh*.018;
  el.style.cssText=`left:${x}px;top:${H-84-(rows-1-i)*dy+jy}px;height:${kh}px;z-index:${10+i*20+(c%2)}`}}

/* ---------- HỒN MA ĐI BẮT ---------- */
function nextKid(){const K=here(),pool=S.set.turns?K.filter(k=>k.calls<S.set.turns):K;if(!pool.length)return null;const m=Math.min(...pool.map(k=>k.calls));let L=pool.filter(k=>k.calls===m);if(L.length>1)L=L.filter(k=>k.id!==S.last);return pick(L)}
async function hunt(id){if(busy)return;const k=id?S.kids.find(x=>x.id===id):nextKid();if(!k)return;busy=true;AC();bgm();stopV();
 const y=$('.yard'),els=[...y.querySelectorAll('.kid')],me=els.find(e=>e.dataset.kid===k.id),dk=$('#dark');y.querySelector('.yb').style.visibility='hidden';y.querySelector('.hint').textContent='Suỵt… có ai đó đang tới…';
 fx.thunder();const spot=e=>{const r=e.getBoundingClientRect();dk.style.setProperty('--x',r.left+r.width/2+'px');dk.style.setProperty('--y',r.top+r.height*.42+'px');dk.style.setProperty('--r',Math.max(70,r.height*.62)+'px');els.forEach(q=>q.classList.toggle('lit',q===e))};
 dk.classList.add('on');await wait(500);
 if(!id&&els.length>1){let last=null;const st=16;for(let i=0;i<st;i++){let e;do e=pick(els);while(e===last);last=e;if(i===st-1&&e===me){e=els.find(q=>q!==me)}spot(e);fx.tick(i);if(i%4===0)fx.heart();await wait(80+Math.pow(i/st,2.4)*430)}}
 spot(me);fx.heart();me.querySelector('img').src=av(k,'wow');await wait(700);
 /* hồn ma bay vào, nắm tay dẫn bạn đó đi */
 const r=me.getBoundingClientRect(),F=$('#fly'),h=r.height;const p=document.createElement('div');p.className='pair';p.style.height=h+'px';p.innerHTML=`<span class="gh" style="height:${h*.92}px">${BA.ghost()}</span>`;F.appendChild(p);
 const gw=h*.8,X=r.left+r.width/2-gw-h*.18,Y=r.top;fx.whoosh();
 await p.animate([{transform:`translate(${-gw*1.6}px,${Y-h*1.1}px) rotate(12deg)`},{transform:`translate(${X*.5}px,${Y-h*.5}px) rotate(-6deg)`,offset:.6},{transform:`translate(${X}px,${Y}px)`}],{duration:1150,easing:'ease-in-out',fill:'forwards'}).finished;
 fx.slam();me.classList.add('gone');const kd=document.createElement('img');kd.className='kd walk';kd.src=av(k,'wow');p.appendChild(kd);
 slam(`Bắt được ${esc(k.n)}!`,1500);vil(pick(['catch1','catch2','catch3','catch4']));await wait(650);dk.style.setProperty('--r','2400px');
 const cx=innerWidth/2-gw,sy=S.set.place==='ship'?innerHeight*.62:innerHeight*.56; /* đi xa dần về phía hang ổ */
 await p.animate([{transform:`translate(${X}px,${Y}px) scale(1)`},{transform:`translate(${(X+cx)/2}px,${(Y+sy-h*.5)/2}px) scale(.72)`,offset:.5},{transform:`translate(${cx+gw*.35}px,${sy-h*.55}px) scale(.28)`}],{duration:1900,easing:'ease-in-out',fill:'forwards'}).finished;
 fx.creak();$('#wipe').classList.add('on');await wait(520);p.remove();dk.classList.remove('on');dk.style.removeProperty('--r');
 S.scr='cell';S.last=k.id;S.cur={id:k.id,q:nextQ(),res:null,show:false};render();await wait(120);$('#wipe').classList.remove('on');fx.clank();busy=false;await wait(500);ask()}
function slam(h,ms){const s=$('#slam');s.innerHTML='<div>'+h+'</div>';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),ms)}

/* ---------- HANG Ổ ---------- */
const kid=()=>S.kids.find(k=>k.id===S.cur.id);
const famHTML=i=>{const c=FAM[i].c;return CELL.slice(1).filter(k=>c[k].length).map(k=>`<b>${POSS[k]}</b><span>${c[k].map(x=>`${x.opp?'≠ ':''}<button class="say" data-say="${esc(x.w)}"><u>${esc(x.w)}</u></button> <small>${esc(x.m)}</small>`).join(' · ')}</span>`).join('')};
function rCell(){place('in');const C=S.cur,q=C.q,k=kid(),R=C.res,md=!R?'evil':R.ok?'mad':'joy',A=ASK[q.t],sh=C.show||R;
 const ansH=q.t==='f'?'':q.a.map(x=>`<button class="al" data-say="${esc(x.w)}"><span>🔊 ${esc(x.w)}</span><em>${esc(x.m)}</em></button>`).join('hoặc');
 app.innerHTML=`<div class="cell"><div class="vilbox">${BA.villain(S.set.place,md)}</div>
 <div class="mid"><div class="box q">${S.set.time&&!R?'<div class="fuse"><i></i></div>':''}<div class="lead">${PL[S.set.place].v} hỏi <b>${esc(k.n)}</b>:</div><div class="w"><button class="say" data-say="${esc(q.w)}">${esc(q.w)}</button><sup>${esc(q.pos)}</sup></div><div class="ask">${A[0]}<small>${A[1]}</small></div>
 ${sh?`<div class="ans">${ansH}${R||q.t==='f'?`<div class="famt" ${ansH?'':'style="border:0;padding:0;margin:0"'}>${famHTML(q.i)}</div>`:''}</div>`:'<div class="ans hid">? ? ?</div>'}</div>
 <div class="box judge"><img src="${TEACH}" alt="">${R?`<div class="res" style="color:${R.ok?'var(--grn)':'var(--red)'}">${R.ok?(k.coins?`Đúng rồi! ${esc(k.n)} được thả, giữ nguyên ${k.coins} xu.`:`Đúng rồi! ${esc(k.n)} được thả ra.`):(R.took?`Sai rồi! ${esc(k.n)} bị móc túi mất ${R.took} xu.`:`Sai rồi! Mà túi ${esc(k.n)} rỗng, chẳng còn gì để lấy.`)}</div><div class="row"><button class="b gold" data-a="next">Tiếp tục ▶</button><button class="b" data-a="undo">↶ Bấm nhầm, sửa lại</button><button class="b" data-a="ansay">🔊 Nghe đáp án</button></div>`
  :`<p>Trợ lý ơi, nói nhỏ cho ta biết: nó trả lời đúng hay sai?</p><div class="row"><button class="b grn yes" data-a="yes">✓ Đúng</button><button class="b red no" data-a="no">✗ Sai</button><button class="b" data-a="show">${C.show?'🙈 Giấu':'👁 Đáp án'}</button><button class="b" data-a="again">🔊 Hỏi lại</button><button class="b" data-a="swap">🔁 Đổi từ</button></div>`}</div></div>
 <div class="cage ${R&&R.ok?'open':''}">${BA.cageB}<img class="${!R?'sc':R.ok?'hop':'shake'}" src="${av(k,!R?'wow':R.ok?'laugh':'sad')}" alt="">${BA.cageF.replace('<svg ','<svg class="f" ')}<div class="plate">${esc(k.n)}<i>${k.coins} xu</i></div></div></div>`}
function fuse(){clearInterval(timer);const T=S.set.time;if(!T||S.cur.res)return;const t0=Date.now();let lt=T;timer=setInterval(()=>{const f=$('.fuse'),i=f&&f.firstElementChild;if(!i){clearInterval(timer);return}const l=T-(Date.now()-t0)/1000;i.style.transform=`scaleX(${Math.max(0,l/T)})`;const c=Math.ceil(l);if(c!==lt&&c<=5&&c>0){lt=c;fx.tick(10-c)}
 if(l<=0){clearInterval(timer);f.classList.add('up');setTimeout(()=>f.classList.remove('up'),700);fx.gong();seq([()=>vil('time1')])}},100)}
async function ask(){const q=S.cur.q,id=S.cur;clearInterval(timer);const f=$('.fuse i');if(f)f.style.transform='';await seq([()=>vil(pick(['word1','word2','word3'])),()=>word(q.w,1),()=>vil(q.t+pick(['1','2'])),()=>wait(250),()=>word(q.w,1)]);if(S.cur===id&&S.cur.q===q&&S.scr==='cell'&&!S.cur.res)fuse()}
const sayAns=()=>{const q=S.cur.q;const L=q.t==='f'?CELL.slice(1).flatMap(c=>FAM[q.i].c[c].filter(x=>!x.note).map(x=>x.w)):q.a.map(x=>x.w);return L.map(w=>()=>word(w))};
async function judge(ok){if(busy||S.cur.res)return;busy=true;clearInterval(timer);stopV();const k=kid(),C=S.cur;
 slam(ok?'Psst… đúng rồi!':'Psst… sai rồi!',900);await wait(850);
 const from=$('.cage').getBoundingClientRect();
 const took=ok?0:Math.min(k.coins,S.set.pen==='all'?k.coins:+S.set.pen);k.calls++;S.n++;
 if(ok)k.ok++;else{k.bad++;k.coins-=took;S.loot+=took;k.miss.push(missOf(C.q))}
 C.res={ok,took};render();if(ok){fx.ok();fx.clank()}else{fx.no();if(took){flyCoins(from,Math.min(14,4+took/10|0));fx.coins()}}busy=false;
 seq([()=>wait(ok?500:700),()=>vil(ok?pick(['ok1','ok2','ok3']):took?pick(['no1','no2','no3']):'broke1'),...(C.q.t==='f'?[]:sayAns())])}
const missOf=q=>q.t==='f'?`${q.w} (cả họ từ)`:`${q.w} → ${q.a.map(x=>x.w).join(' / ')}`;
function undo(){const k=kid(),R=S.cur.res;if(!R||busy)return;stopV();k.calls--;S.n--;if(R.ok)k.ok--;else{k.bad--;k.coins+=R.took;S.loot-=R.took;k.miss.pop()}S.cur.res=null;S.cur.show=false;render()}
function flyCoins(r,n){const t=$('.loot').getBoundingClientRect();for(let i=0;i<n;i++){const d=document.createElement('div');d.className='cf';d.innerHTML=BA.coin;document.body.appendChild(d);const x=r.left+r.width*(.35+Math.random()*.3),y=r.top+r.height*.7;
 d.animate([{transform:`translate(${x}px,${y}px) scale(.6)`},{transform:`translate(${x-60+Math.random()*120}px,${y-140-Math.random()*90}px) scale(1.3) rotate(200deg)`,offset:.4},{transform:`translate(${t.left+10}px,${t.top}px) scale(.6) rotate(540deg)`}],{duration:1100,delay:i*70,easing:'ease-in-out',fill:'both'}).onfinish=()=>d.remove();d.style.left=d.style.top=0}}

/* ---------- TỔNG KẾT ---------- */
function rEnd(){place('out');const K=S.kids.filter(k=>k.here||k.calls).slice().sort((a,b)=>b.coins-a.coins||b.ok-a.ok||a.n.localeCompare(b.n,'vi')),mx=K.length?K[0].coins:0,W=mx>0?K.filter(k=>k.coins===mx):[],aw=S.set.award,bon=aw[0]==='x'?`+${aw.slice(1)} xu`:`+${aw} điểm`;
 app.innerHTML=`<div class="endw"><h1>${W.length?(W.length===1?`${esc(W[0].n)} thoát nạn với ${mx} xu!`:`${W.length} bạn giữ được nhiều xu nhất!`):'Bọn cướp lấy sạch xu rồi!'}</h1>
 <div class="pod ${W.length>5?'sm':''}">${W.length?W.map(k=>`<div><img src="${GZ.url(Object.assign({},k.look,{face:'laugh',hat:'crown'}),'full')}" alt=""><b>${esc(k.n)} · ${bon}</b></div>`).join(''):`<div style="width:220px">${BA.villain(S.set.place,'joy')}</div>`}</div>
 <section class="box card"><div class="row" style="justify-content:space-between"><h2>Bảng xu cuối đêm</h2><div class="row"><b>Thưởng:</b>${seg('award',[['2','+2 điểm'],['3','+3 điểm'],['x50','+50 xu']])}</div></div>
 <div class="scr"><table class="tb"><tr><th class="n">#</th><th>Học sinh</th><th class="n">Còn lại</th><th class="n">Đúng</th><th class="n">Sai</th><th class="n">Thưởng</th><th>Từ cần ôn lại</th></tr>${K.map(k=>{const t=W.includes(k);return `<tr class="${t?'top':''}"><td class="n">${K.findIndex(x=>x.coins===k.coins)+1}</td><td><b>${esc(k.n)}</b></td><td class="n">${t&&aw[0]==='x'?k.coins+ +aw.slice(1):k.coins} xu</td><td class="n">${k.ok}</td><td class="n">${k.bad}</td><td class="n"><b>${t?bon:''}</b></td><td>${k.miss.map(esc).join('<br>')}</td></tr>`}).join('')}</table></div>
 <p>Bọn cướp gom được <b>${S.loot} xu</b>.</p><div class="row">${LKEY&&(W.length||S.paid)&&(aw[0]!=='x'||S.paid)?(paidUp()?`<span class="b on">✓ Đã cộng vào bảng điểm lớp</span>`:`<button class="b grn" data-a="pay">🏆 Cộng điểm vào bảng điểm lớp</button>`):''}<button class="b red" data-a="replay">🔄 Chơi ván mới (giữ danh sách)</button><button class="b" data-a="setup">⚙ Đổi danh sách / luật chơi</button>${S.back?'<button class="b" data-a="resume">↩ Quay lại chơi tiếp</button>':''}</div></section></div>`}
function finish(){stopV();if(S.scr==='cell'&&!S.cur.res)S.cur=null;S.back=true;S.scr='end';render();scrollTo(0,0);const any=here().some(k=>k.coins>0);fx.win();seq([()=>vil('end1'),...(any?[]:[()=>vil('win1')])])}
function reset(){S.kids.forEach(k=>Object.assign(k,{coins:+S.set.start,calls:0,ok:0,bad:0,miss:[]}));S.loot=0;S.n=0;S.cur=null;S.last=null;S.bag=null;S.back=false;S.paid=null}

/* ---------- KHUNG NỔI ---------- */
function ov(t,h){const o=$('#ov');o.innerHTML=`<div class="box"><div class="hd"><h2>${t}</h2><button class="b" data-a="x">✕ Đóng</button></div>${h}</div>`;o.hidden=false}
function ovClass(){ov('Danh sách & xu',`<div class="row" style="margin-bottom:.7rem"><input id="one" placeholder="Bạn vào trễ? Gõ tên…" style="border:3px solid var(--k);border-radius:12px;padding:.5rem .7rem;font-weight:700;background:#fff;flex:1 1 12rem"><button class="b grn" data-a="add1">＋ Thêm</button></div>
 <div class="scr"><table class="tb"><tr><th>Học sinh</th><th class="n">Nam/Nữ</th><th class="n">Xu</th><th class="n">Bị bắt</th><th class="n">Có mặt</th></tr>${S.kids.map(k=>`<tr data-id="${k.id}"><td><b>${esc(k.n)}</b></td><td class="n mini"><button data-k="g" class="${k.g==='f'?'nu':'nam'}">${k.g==='f'?'Nữ':'Nam'}</button></td><td class="n"><span class="mini"><button data-k="-">−10</button> <b>${k.coins}</b> <button data-k="+">＋10</button></span></td><td class="n">${k.calls}</td><td class="n mini"><button data-k="here">${k.here?'✓':'vắng'}</button></td></tr>`).join('')}</table></div>`)}
function ovKey(){ov('Đáp án · 25 họ từ',`<p style="margin-top:0">Đang chiếu lên màn hình thì nhớ đóng lại trước khi hỏi. Bấm vào từ để nghe.</p>${FAM.map((f,i)=>`<div style="margin-bottom:.9rem"><b style="font-size:1.15rem;color:var(--red)">${i+1}. ${f.root}</b><div class="famt" style="margin-top:.2rem">${famHTML(i)}</div></div>`).join('')}`)}

/* ================= BẤM ================= */
const add=L=>{let n=0;L.forEach(x=>{if(addKid(x))n++});return n};
const ACT={
 add(){const n=add($('#names').value.split(/[\n,;]+/));if(n){fx.ok()}else toast('Chị gõ tên vào ô trước nhé (tên trùng sẽ bỏ qua).');render()},
 site(){add(siteRoster());fx.ok();render()},demo(){add(['Gia Hưng','Bảo Ngọc','Thị Mận','Tuấn Kiệt','Ánh Tuyết','Văn Tèo','Lan Hương','Quốc Bảo','Cẩm Tú','Đức Mạnh','Hoài Thương','Hải Đăng'].map(x=>x));fx.ok();render()},
 wipe(b){if(!b.dataset.s){b.dataset.s=1;b.textContent='⚠ Bấm lần nữa để xoá';return}S.kids=[];render()},
 start(){reset();syncRoster();S.scr='yard';render();scrollTo(0,0);AC();bgm();fx.thunder()},hunt(){hunt()},yes(){judge(true)},no(){judge(false)},
 show(){S.cur.show=!S.cur.show;const w=$('.fuse i'),tr=w&&w.style.transform;const t=timer;rCell();if(w&&$('.fuse i'))$('.fuse i').style.transform=tr;save()},
 again(){ask()},swap(){S.cur.q=nextQ();S.cur.show=false;render();ask()},undo,next(){stopV();duck(0);S.cur=null;S.scr='yard';render()},ansay(){seq(sayAns())},
 end(b){if(!b.dataset.s){b.dataset.s=1;b.textContent='⚠ Bấm lần nữa để kết thúc';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent='🏁 Kết thúc'}},3000);return}if(!busy)finish()},'end!'(){finish()},
 pay(){pay();fx.coins();render()},
 replay(){reset();S.scr='yard';render();bgm();fx.thunder()},setup(){reset();S.scr='setup';render()},resume(){S.scr='yard';S.cur=null;S.back=false;render()},
 class(){ovClass()},key(){ovKey()},x(){$('#ov').hidden=true;if(!busy){if(S.scr==='yard')render();else if(S.scr==='cell'){const p=$('.plate i');if(p)p.textContent=kid().coins+' xu'}else render()}},add1(){if(addKid($('#one').value)){fx.ok();save();ovClass()}else toast('Tên này có rồi hoặc ô đang trống.')},
 bgm(b){try{SW_BGM.pop(b)}catch(e){}},'z-'(){if(!busy)setZ(Z-.1)},'z+'(){if(!busy)setZ(Z+.1)},fs(){const e=document.documentElement;try{document.fullscreenElement?document.exitFullscreen():e.requestFullscreen().catch(()=>{})}catch(e){}},
 fall(){S.set.fams=null;keepOpen()}};
function keepOpen(){const d=$('details')&&$('details').open,y=scrollY,t=$('#names')?$('#names').value:'';render();if($('details'))$('details').open=d;if($('#names'))$('#names').value=t;scrollTo(0,y)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;AC();const d=b.dataset;
 if(d.say){stopV();word(d.say);return}
 if(d.k){const k=S.kids.find(x=>x.id===b.closest('[data-id]').dataset.id),inOv=!!b.closest('#ov');fx.tap();if(d.k==='g'){k.g=k.g==='f'?'m':'f';k.look=mkLook(k.g,usedSet(k))}else if(d.k==='look')k.look=mkLook(k.g,usedSet(k));else if(d.k==='here')k.here=!k.here;else if(d.k==='del')S.kids=S.kids.filter(x=>x!==k);else if(d.k==='+')k.coins+=10;else if(d.k==='-')k.coins=Math.max(0,k.coins-10);save();if(inOv){const s=$('#ov>.box').scrollTop;ovClass();$('#ov>.box').scrollTop=s}else keepOpen();return}
 if(d.kid){hunt(d.kid);return}
 if(d.cls){add(LS.get('pu-roster-'+d.cls,[]));render();return}
 if(d.set){fx.tap();S.set[d.set]=/^(start|turns|time)$/.test(d.set)?+d.v:d.v;if(d.set==='start')S.kids.forEach(k=>k.coins=+d.v);keepOpen();return}
 if(d.fam){let f=S.set.fams||FAM.map((_,i)=>i);const i=+d.fam;f=f.includes(i)?f.filter(x=>x!==i):f.concat(i);S.set.fams=f.length&&f.length<FAM.length?f:null;S.bag=null;keepOpen();return}
 if(d.a&&ACT[d.a]){if(!/^(hunt|yes|no|start|end)/.test(d.a))fx.tap();ACT[d.a](b)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ov').hidden)ACT.x();if(e.key==='Enter'&&e.target.id==='one')ACT.add1();if(e.target.matches('input,textarea,button')||busy||!$('#ov').hidden)return;if(e.key==='Enter'){if(S.scr==='yard'){const b=$('.yb .b');b&&b.click()}else if(S.scr==='cell'&&S.cur.res)ACT.next()}});
addEventListener('resize',()=>{document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px');huddle()});
document.fonts&&document.fonts.ready.then(()=>{document.documentElement.style.setProperty('--hh',$('#top').offsetHeight+'px');huddle()});
if(S.scr==='setup'&&(SES||!S.kids.length)){const R=siteRoster(),off=(LKEY&&LS.get(LKEY,{}).absent)||{};R.forEach(n=>addKid(n));if(SES){const inR=new Set(R.map(strip));S.kids=S.kids.filter(k=>inR.has(strip(k.n)));S.kids.forEach(k=>{k.here=!off[k.n]})}}if(S.scr==='cell'&&!S.cur)S.scr='yard';
document.documentElement.style.setProperty('--z',Z);window.BC={S,mkQs,FAM,givens,answers,guessG,get busy(){return busy}};render();
})();
