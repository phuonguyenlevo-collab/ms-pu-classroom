/* =========================================================================
   STARTERS WORLD – thế giới game dùng chung cho mọi unit Starters
   · chọn 1 hoặc nhiều unit → mọi game lấy từ vựng của các unit đó
   · 3 giọng Kokoro (Heart, Bella, George) + tốc độ + kiểu giọng
   · lượt chơi chia đều + cộng điểm vào bảng Thi đua của pu-kit
   ========================================================================= */
(function(){
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
function hsh(t){let h=5381;for(const ch of t)h=(((h*33)>>>0)^ch.codePointAt(0))>>>0;return h.toString(36)}
const SW=window.SW={$,$$,esc,LS,shuffle,pick,hsh};
const CF=window.SW_CFG||{};SW.cfg=CF;
const LID=CF.lid||'sw-starters';const KP=CF.kp||'sw-'; /* tiền tố localStorage riêng từng cấp */

/* ---------- cài đặt ---------- */
const DEF={units:CF.units||[4],v:'auto',spd:1,mood:'n',hero:'pinky',z:1,gs:1};
const ST=SW.st=Object.assign({},DEF,LS.get(KP+'set',{}));
const save=()=>LS.set(KP+'set',ST);
const UN=window.SW_UNITS,IT=window.SW_ITEMS,LN=window.SW_LINES;
SW.units=()=>UN.filter(u=>ST.units.includes(u.no));
/* từ vựng của các unit đã chọn (không trùng) */
SW.words=function(){const seen=new Set(),out=[];SW.units().forEach(u=>u.W.forEach(([w,img,vi])=>{if(seen.has(w))return;seen.add(w);out.push({w,img,vi,u:u.no})}));return out};
/* đồ vật có nhãn (đồ ăn, quần áo…) – ưu tiên unit đã chọn, thiếu thì mượn unit khác */
SW.items=function(kinds,min){const sel=new Set(SW.words().map(x=>x.w));const all=Object.entries(IT).filter(([w,m])=>kinds.includes(m.k)).map(([w,m])=>Object.assign({w},m));
  const mine=all.filter(x=>sel.has(x.w));let extra=[];if(mine.length<min){extra=shuffle(all.filter(x=>!sel.has(x.w))).slice(0,min-mine.length);extra.forEach(x=>x.borrow=1)}
  return {list:mine.concat(extra),borrowed:extra.length}};
SW.vi=w=>{for(const u of UN)for(const x of u.W)if(x[0]===w)return x[2];return''};
SW.unitLabel=()=>{const n=ST.units.slice().sort((a,b)=>a-b);if(!n.length)return'Chưa chọn unit';if(n.length===UN.length)return'Tất cả unit';
  const r=[];let s=n[0],p=n[0];for(let i=1;i<=n.length;i++){if(n[i]===p+1){p=n[i];continue}r.push(s===p?(s===0?'Hello':'U'+s):(s===0?'Hello':'U'+s)+'–'+p);s=p=n[i]}return r.join(', ')};

/* ---------- âm thanh 8-bit ---------- */
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function beep(f,t,d,type,v,slide){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t;o.type=type||'square';o.frequency.setValueAtTime(f,T);if(slide)o.frequency.exponentialRampToValueAtTime(slide,T+d);
  g.gain.setValueAtTime(v||.07,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(c.destination);o.start(T);o.stop(T+d+.02)}
const SFX={
 coin(){beep(988,0,.07);beep(1319,.07,.25)},
 ok(){[523,659,784,1047].forEach((f,i)=>beep(f,i*.07,.16,'square',.06));beep(1568,.3,.3,'triangle',.08)},
 no(){beep(220,0,.18,'sawtooth',.06,140);beep(160,.17,.3,'sawtooth',.06,90)},
 tap(){beep(660,0,.05,'square',.04)},
 pop(){beep(400,0,.12,'square',.06,900)},
 step(){beep(300,0,.04,'triangle',.05)},
 jump(){beep(330,0,.2,'square',.05,880)},
 whoosh(){beep(900,0,.25,'triangle',.05,200)},
 win(){[523,523,659,784,659,784,1047].forEach((f,i)=>beep(f,i*.11,.14,'square',.06));[262,330,392,523].forEach((f,i)=>beep(f,i*.2,.25,'triangle',.06))},
 lose(){[392,349,311,262].forEach((f,i)=>beep(f,i*.16,.2,'square',.05))},
 door(){beep(200,0,.1,'square',.05);beep(260,.1,.1,'square',.05)},
 cash(){beep(1200,0,.06);beep(1600,.06,.06);beep(2000,.12,.2,'triangle',.06)},
 ding(){beep(1568,0,.5,'triangle',.08);beep(2093,.05,.5,'sine',.05)},
 splash(){beep(500,0,.25,'sawtooth',.03,80);beep(1200,.05,.2,'triangle',.03,300)},
 boing(){beep(200,0,.25,'triangle',.07,700)},
 hit(){beep(120,0,.15,'square',.08,60)},
 moo(){beep(180,0,.5,'sawtooth',.05,140)},
 tick(){beep(1000,0,.03,'square',.03)},
};
SW.sfx=k=>{try{SFX[k]&&SFX[k]()}catch(e){}};

/* ---------- giọng đọc (mp3 Kokoro 3 giọng) ---------- */
const AU=window.SW_AUDIO||{};const AS={};for(const v in AU)AS[v]=new Set(AU[v]);
/* bài cấp khác (Movers…) dùng lại giọng đã thu của Starters: SW_AUDIO2 + SW_CFG.au2 = thư mục audio dùng chung */
const AU2=window.SW_AUDIO2||{};const AS2={};for(const v in AU2)AS2[v]=new Set(AU2[v]);const has=(v,h)=>(AS[v]&&AS[v].has(h))||(AS2[v]&&AS2[v].has(h));
const VNAME={h:'Heart',b:'Bella'};if(ST&&ST.v==='g')ST.v='auto';
const MOOD={n:{r:1,keep:true,t:'Bình thường'},fun:{r:1.1,keep:false,t:'😄 Vui tươi'},calm:{r:.9,keep:false,t:'😌 Trầm ấm'}};
let cur=null,curEnd=null;
SW.stop=function(){if(cur){cur.onended=cur.onerror=null;try{cur.pause()}catch(e){}cur=null}try{speechSynthesis.cancel()}catch(e){}const e=curEnd;curEnd=null;e&&e(false)};
/* who = giọng gợi ý của nhân vật ('h'|'b'|'g') */
SW.voiceFor=function(text,who){if(who==='g')who='h';if(ST.v==='h'||ST.v==='b')return ST.v;if(ST.v!=='mix'&&who)return who;return 'hb'[parseInt(hsh(text),36)%2]};
SW.say=function(text,who){return new Promise(res=>{SW.stop();text=String(text).replace(/’/g,"'");const h=hsh(text);let v=SW.voiceFor(text,who);
  if(!has(v,h))v=['h','b'].find(x=>has(x,h));
  const md=MOOD[ST.mood]||MOOD.n;curEnd=res;
  if(v){const a=new Audio((AS[v]&&AS[v].has(h)?'':(CF.au2||''))+'audio/'+v+'/'+h+'.mp3');cur=a;a.playbackRate=ST.spd*md.r;try{a.preservesPitch=md.keep;a.mozPreservesPitch=md.keep;a.webkitPreservesPitch=md.keep}catch(e){}
    a.onended=()=>{if(cur===a){cur=null;curEnd=null;res(true)}};a.onerror=()=>{if(cur===a){cur=null;fb()}};a.play().catch(()=>{if(cur===a){cur=null;fb()}});return}
  fb();
  function fb(){try{const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.85*ST.spd;u.onend=u.onerror=()=>{if(curEnd===res){curEnd=null;res(true)}};speechSynthesis.speak(u)}catch(e){curEnd=null;res(true)}}})};
SW.sayAll=async function(list,who,gap){for(const t of list){const ok=await SW.say(t,who);if(ok===false)return false;await new Promise(r=>setTimeout(r,gap||260))}return true};
SW.line=(k,who)=>SW.say(LN[k],who);

/* ---------- lượt chơi & điểm (dùng chung bảng Thi đua của pu-kit) ---------- */
let RO={mode:'solo',name:'',roster:[],cls:''},bag=[];SW.turn='';
document.addEventListener('pu:ready',e=>{RO=e.detail||RO;if(RO.mode==='group'&&RO.roster&&RO.roster.length){bag=[];nextTurn(true)}else{SW.turn=RO.name||'';}turnLbl()});
const TKEY=()=>'pu-thidua-'+LID+(RO.cls?'-'+RO.cls:'');
function nextTurn(silent){const R=(RO.roster||[]).filter(Boolean);if(!R.length)return;if(!bag.length)bag=shuffle(R.filter(n=>n!==SW.turn));if(!bag.length)bag=shuffle(R);SW.turn=bag.shift();turnLbl();
  if(!silent){SW.sfx('pop');SW.toast('🎲 Tới lượt: <b>'+esc(SW.turn)+'</b>')}}
SW.nextTurn=nextTurn;
function turnLbl(){const b=$('#bTurn');if(!b)return;if(RO.mode!=='group'){b.style.display=RO.name?'':'none';$('#tLbl').textContent=RO.name||'';return}
  b.style.display='';const p=(LS.get(TKEY(),{pts:{}}).pts||{})[SW.turn]||0;$('#tLbl').innerHTML='Lượt: <b>'+esc(SW.turn)+'</b> · '+p+'⭐'}
const STAT={dung:0,tong:0};
SW.good=function(n){n=n||1;STAT.dung++;STAT.tong++;if(RO.mode==='group'&&SW.turn){const d=LS.get(TKEY(),null)||{day:new Date().toDateString(),pts:{},done:[],off:[],cur:''};d.pts=d.pts||{};d.pts[SW.turn]=(d.pts[SW.turn]||0)+n;LS.set(TKEY(),d);turnLbl()}};
SW.bad=function(){STAT.tong++};
window.PU_GETSCORE=()=>({dung:STAT.dung,tong:STAT.tong,chua:0});

/* ---------- giao diện chung ---------- */
let tT=null;SW.toast=function(h,ms){const t=$('#toast');t.innerHTML=h;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms||1800)};
SW.modal=function(html,cls){const o=$('#ov'),b=$('#ovBox');b.className='box '+(cls||'');b.innerHTML=html;o.classList.add('on');return b};
SW.close=()=>{$('#ov').classList.remove('on')};
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov'||e.target.closest('[data-close]'))SW.close()});
SW.confetti=function(n){const f=$('#fx');const C=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff9f1c'];for(let i=0;i<(n||40);i++){const d=document.createElement('i');d.style.left=Math.random()*100+'vw';d.style.background=pick(C);d.style.animationDelay=Math.random()*.5+'s';d.style.animationDuration=1.4+Math.random()*1.2+'s';f.appendChild(d);setTimeout(()=>d.remove(),3200)}};
/* bay hình từ phần tử a tới b */
SW.fly=function(html,a,b,ms){return new Promise(res=>{if(!a||!b)return res();const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();const d=document.createElement('div');d.className='flyer';d.innerHTML=html;document.body.appendChild(d);
  const s=Math.min(ra.width,ra.height,90);d.style.cssText=`left:${ra.left+ra.width/2-s/2}px;top:${ra.top+ra.height/2-s/2}px;width:${s}px;height:${s}px`;
  const dx=rb.left+rb.width/2-(ra.left+ra.width/2),dy=rb.top+rb.height/2-(ra.top+ra.height/2);
  d.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx/2}px,${dy/2-80}px) scale(1.15)`},{transform:`translate(${dx}px,${dy}px) scale(.6)`}],{duration:ms||650,easing:'ease-in-out'}).onfinish=()=>{d.remove();res()}})};
SW.hero=(face)=>PX.cast(ST.hero,face);
SW.pic=(c,cls)=>PX.pic(c,cls);

/* cỡ chữ 70–210% */
function zoom(){document.documentElement.style.setProperty('--z',ST.z);$('#zv').textContent=Math.round(ST.z*100)+'%'}
$('#zm').onclick=()=>{ST.z=Math.max(.7,Math.round((ST.z-.1)*10)/10);save();zoom()};$('#zp').onclick=()=>{ST.z=Math.min(2.1,Math.round((ST.z+.1)*10)/10);save();zoom()};
zoom();

/* ---------- bảng chọn unit ---------- */
function unitsP(){const firstImg=u=>(u.W.find(w=>!/\*|\+/.test(w[1]))||u.W[0])[1];
  const b=SW.modal(`<div class="mh"><h3>📚 Hôm nay ôn unit nào?</h3><button class="pb sm" data-close>✕</button></div>
  <p class="note">Tick 1 hoặc nhiều unit. Mọi game trên bản đồ sẽ dùng từ vựng của các unit này.</p>
  <div class="row"><button class="pb sm" data-q="all">Tất cả</button><button class="pb sm" data-q="none">Bỏ hết</button>${(CF.presets||[['0-5','Hello–U5'],['6-10','U6–U10'],['11-15','U11–U15']]).map(p=>`<button class="pb sm" data-q="${p[0]}">${p[1]}</button>`).join('')}</div>
  <div class="ugrid">${UN.map(u=>`<label class="uc ${ST.units.includes(u.no)?'on':''}"><input type="checkbox" value="${u.no}" ${ST.units.includes(u.no)?'checked':''}>${PX.pic(firstImg(u),'ui')}<span><b>${u.no?'Unit '+u.no:'Hello!'}</b><small>${esc(u.t)}</small><i>${esc(u.vi)} · ${u.W.length} từ</i></span></label>`).join('')}</div>
  <div class="row end"><span class="note" id="uCnt"></span><button class="pb go" data-close>✔ Xong</button></div>`,'wide');
  const sync=()=>{ST.units=$$('.uc input',b).filter(i=>i.checked).map(i=>+i.value);$$('.uc',b).forEach(l=>l.classList.toggle('on',l.querySelector('input').checked));save();$('#uLbl').textContent=SW.unitLabel();$('#uCnt').textContent=SW.words().length+' từ vựng được chọn';document.dispatchEvent(new Event('sw:units'))};
  b.addEventListener('change',sync);b.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(!q)return;const v=q.dataset.q;$$('.uc input',b).forEach(i=>{const n=+i.value;i.checked=v==='all'?true:v==='none'?false:(n>=+v.split('-')[0]&&n<=+v.split('-')[1])});sync()});sync()}
/* ---------- bảng giọng đọc ---------- */
function voiceP(){const card=(k,ch,t,d)=>`<button class="vc ${ST.v===k?'on':''}" data-v="${k}"><img class="pxi" src="${PX.cast(ch,'happy')}"><b>${t}</b><small>${d}</small></button>`;
  const b=SW.modal(`<div class="mh"><h3>🔊 Giọng đọc</h3><button class="pb sm" data-close>✕</button></div>
  <div class="vgrid">${card('auto','frog','🎭 Theo nhân vật','Mỗi nhân vật 1 giọng Heart hoặc Bella')}${card('h','strawberry','Heart','Giọng nữ · ấm áp')}${card('b','peach','Bella','Giọng nữ · tươi vui')}${card('mix','lemon','🔀 Luân phiên','Đổi Heart/Bella theo từng câu')}</div>
  <h4>Tốc độ đọc</h4><div class="seg" id="sSeg">${[[.8,'🐢 Chậm'],[.9,'Hơi chậm'],[1,'Vừa'],[1.15,'🐇 Nhanh']].map(([v,t])=>`<button data-s="${v}" class="${ST.spd==v?'on':''}">${t}</button>`).join('')}</div>
  <h4>Kiểu giọng</h4><div class="seg" id="mSeg">${Object.entries(MOOD).map(([k,m])=>`<button data-m="${k}" class="${ST.mood===k?'on':''}">${m.t}</button>`).join('')}</div>
  <p class="note">“Vui tươi” đọc cao và nhanh hơn một chút, “Trầm ấm” đọc thấp và chậm hơn (máy chỉnh cao độ, không phải cảm xúc thật).</p>
  <div class="row end"><button class="pb" id="vTry">▶ Nghe thử</button><button class="pb go" data-close>✔ Xong</button></div>`);
  b.onclick=e=>{const v=e.target.closest('[data-v]'),s=e.target.closest('[data-s]'),m=e.target.closest('[data-m]');
    if(v){ST.v=v.dataset.v;$$('.vc',b).forEach(x=>x.classList.toggle('on',x===v))}if(s){ST.spd=+s.dataset.s;$$('#sSeg button',b).forEach(x=>x.classList.toggle('on',x===s))}if(m){ST.mood=m.dataset.m;$$('#mSeg button',b).forEach(x=>x.classList.toggle('on',x===m))}
    if(v||s||m){save();vLbl();SW.say("I'd like a banana, please.",v&&v.dataset.v==='auto'?'b':null)}
    if(e.target.id==='vTry')SW.say("Can I have some orange juice, please?")}}
function vLbl(){$('#vLbl').textContent=ST.v==='auto'?'Theo nhân vật':ST.v==='mix'?'Luân phiên':VNAME[ST.v]}
/* ---------- chọn nhân vật ---------- */
const HEROES=window.KW?KW.HEROES:[];if(!HEROES.includes(ST.hero))ST.hero='strawberry';
function heroP(){const b=SW.modal(`<div class="mh"><h3>🧒 Chọn nhân vật của em</h3><button class="pb sm" data-close>✕</button></div><div class="hgrid">${HEROES.map(h=>`<button class="hc ${ST.hero===h?'on':''}" data-h="${h}"><img class="pxi" src="${PX.cast(h)}"></button>`).join('')}</div>`);
  b.onclick=e=>{const h=e.target.closest('[data-h]');if(!h)return;ST.hero=h.dataset.h;save();SW.sfx('coin');$$('.hc',b).forEach(x=>x.classList.toggle('on',x===h));heroLbl();document.dispatchEvent(new Event('sw:hero'))}}
function heroLbl(){$('#heroImg').src=PX.cast(ST.hero,'happy')}
$('#bUnits').onclick=unitsP;$('#bVoice').onclick=voiceP;$('#bHero').onclick=heroP;$('#bTurn').onclick=()=>{if(RO.mode==='group')nextTurn()};
$('#bHome').onclick=()=>{location.hash=''};
$('#uLbl').textContent=SW.unitLabel();vLbl();heroLbl();

/* ===================== BẢN ĐỒ PIXEL ===================== */
const GW=240,GH=135;
const CP=[[6,124],[40,121],[82,118],[108,106],[104,90],[72,84],[40,78],[26,62],[40,48],[76,46],[112,52],[142,64],[176,70],[204,60],[212,44],[194,32],[160,30],[178,21],[212,20],[236,20]];
function spline(P,step){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||P[i+1];for(let t=0;t<1;t+=step){const t2=t*t,t3=t2*t;
  out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}out.push(P[P.length-1]);return out}
const PATH=spline(CP,.02);const LEN=[0];for(let i=1;i<PATH.length;i++)LEN.push(LEN[i-1]+Math.hypot(PATH[i][0]-PATH[i-1][0],PATH[i][1]-PATH[i-1][1]));const TOT=LEN[LEN.length-1];
const at=f=>{const d=f*TOT;let i=LEN.findIndex(x=>x>=d);if(i<=0)return PATH[0];const k=(d-LEN[i-1])/(LEN[i]-LEN[i-1]);return[PATH[i-1][0]+(PATH[i][0]-PATH[i-1][0])*k,PATH[i-1][1]+(PATH[i][1]-PATH[i-1][1])*k]};
const STATIONS=[
 {id:'restaurant',icon:'1f354',t:'Nhà hàng Ms.Uyên',en:'RESTAURANT'},
 {id:'market',icon:'1f6d2',t:'Đi siêu thị',en:'SUPERMARKET'},
 {id:'adventure',icon:'1f5fa',t:'Phiêu lưu khám phá',en:'ADVENTURE'},
 {id:'talk',icon:'1f5bc',t:'Nói theo tranh',en:'PICTURE TALK'},
 {id:'frog',icon:'1f438',t:'Ếch nhảy lá sen',en:'FROG JUMP'},
 {id:'princess',icon:'1f478',t:'Giải cứu công chúa',en:'RESCUE'},
 {id:'run',icon:'1f3c3',t:'Chạy nhảy vượt ải',en:'RUN & JUMP'},
 {id:'detective',icon:'1f575',t:'Thám tử tìm đồ',en:'DETECTIVE'},
 {id:'farm',icon:'1f404',t:'Nông trại vui vẻ',en:'HAPPY FARM'},
 {id:'doctor',icon:'1fa7a',t:'Bác sĩ nhí',en:'LITTLE DOCTOR'},
 {id:'fish',icon:'1f3a3',t:'Câu cá',en:'FISHING'},
 {id:'bus',icon:'1f68c',t:'Hướng dẫn viên',en:'CITY TOUR'},
 {id:'fashion',icon:'1f457',t:'Tiệm thời trang',en:'FASHION SHOP'},
 {id:'race',icon:'1f3b2',t:'Đường đua xúc xắc',en:'DICE RACE'},
];
STATIONS.forEach((s,i)=>{s.f=.065+i*(.94-.065)/(STATIONS.length-1);s.side=i%2?-1:1});
SW.STATIONS=STATIONS;
let heroF=LS.get(KP+'heroF',0);
/* bản đồ vẽ vector: đồng cỏ, đường đất, đá, cây, hoa (phong cách dễ thương) */
function mapSVG(){const K=1600/GW;let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;const O='#5b3a29';
  const P=PATH.map(p=>[p[0]*K,p[1]*K]);const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
  const near=(x,y,r)=>P.some(p=>(p[0]-x)**2+(p[1]-y)**2<r*r);
  const STP=STATIONS.map(s=>{const [x,y]=at(s.f);return[x*K,y*K]});
  const busy=(x,y)=>near(x,y,95)||STP.some(p=>Math.abs(p[0]-x)<150&&Math.abs(p[1]-y)<70)||(x<430&&y<170)||(x>1450&&y<190);
  let g='<rect width="1600" height="900" fill="#9bd667"/>';
  for(let i=0;i<70;i++){const x=R()*1600,y=R()*900;g+=`<ellipse cx="${x|0}" cy="${y|0}" rx="${60+R()*120|0}" ry="${30+R()*60|0}" fill="${R()<.5?'#a8de76':'#8ccc5a'}" opacity=".55"/>`}
  for(let i=0;i<420;i++){const x=R()*1600,y=R()*900;if(near(x,y,64))continue;const c=R()<.5?'#6fae45':'#b7e588';g+=`<path d="M${x|0} ${y|0} q2 -9 4 -1 q2 -12 5 0 q2 -8 4 1" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`}
  // đường đất
  g+=`<path d="${d}" fill="none" stroke="#7db34f" stroke-width="126" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
  g+=`<path d="${d}" fill="none" stroke="#c99a5b" stroke-width="108" stroke-linecap="round" stroke-linejoin="round"/>`;
  g+=`<path d="${d}" fill="none" stroke="#e8c78c" stroke-width="94" stroke-linecap="round" stroke-linejoin="round"/>`;
  g+=`<path d="${d}" fill="none" stroke="#f1d8a6" stroke-width="50" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`;
  for(let k=0;k<P.length;k+=3){const [x,y]=P[k];const ox=(R()-.5)*76,oy=(R()-.5)*76;const r=4+R()*9;
    g+=R()<.75?`<ellipse cx="${(x+ox)|0}" cy="${(y+oy)|0}" rx="${r|0}" ry="${(r*.65)|0}" fill="#d9b276" stroke="#bf935a" stroke-width="2"/>`:`<ellipse cx="${(x+ox)|0}" cy="${(y+oy)|0}" rx="${r|0}" ry="${(r*.7)|0}" fill="#cfc8bd" stroke="#968e82" stroke-width="2"/>`}
  // các món trang trí
  const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="36" rx="34" ry="9" fill="#000" opacity=".12"/><rect x="-7" y="6" width="14" height="30" rx="5" fill="#a86b3c" stroke="${O}" stroke-width="3"/><circle cx="-20" cy="-4" r="22" fill="#5cb85c" stroke="${O}" stroke-width="3"/><circle cx="20" cy="-4" r="22" fill="#5cb85c" stroke="${O}" stroke-width="3"/><circle cx="0" cy="-22" r="26" fill="#6cc566" stroke="${O}" stroke-width="3"/><circle cx="-8" cy="-30" r="8" fill="#9be08a"/><circle cx="10" cy="4" r="4" fill="#ff7b7b" stroke="${O}" stroke-width="1.5"/><circle cx="-18" cy="-8" r="4" fill="#ff7b7b" stroke="${O}" stroke-width="1.5"/></g>`;
  const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="40" rx="26" ry="7" fill="#000" opacity=".12"/><rect x="-6" y="24" width="12" height="16" rx="4" fill="#a86b3c" stroke="${O}" stroke-width="3"/><path d="M0 -50 L26 -8 H14 L32 26 H-32 L-14 -8 H-26Z" fill="#4fa865" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M-4 -34 l-10 18" stroke="#8fdc9a" stroke-width="4" stroke-linecap="round"/></g>`;
  const bush=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="14" rx="34" ry="7" fill="#000" opacity=".1"/><circle cx="-18" cy="2" r="15" fill="#64bd54" stroke="${O}" stroke-width="3"/><circle cx="18" cy="2" r="15" fill="#64bd54" stroke="${O}" stroke-width="3"/><circle cx="0" cy="-6" r="19" fill="#72c860" stroke="${O}" stroke-width="3"/><circle cx="-6" cy="-12" r="5" fill="#a3e48d"/></g>`;
  const rock=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 10 C-28 -6 -14 -18 0 -16 C16 -20 28 -6 24 10Z" fill="#cdc7bc" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M-12 -8 q6 -5 12 -3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const flower=(x,y,c)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*6).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*6).toFixed(1)}" r="5" fill="${c}" stroke="${O}" stroke-width="1.6"/>`).join('')}<circle r="3.6" fill="#ffd84d" stroke="${O}" stroke-width="1.4"/></g>`;
  const mush=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-5" y="-4" width="10" height="14" rx="4" fill="#fff4e0" stroke="${O}" stroke-width="2.4"/><path d="M-16 -2 C-16 -18 16 -18 16 -2Z" fill="#ff6b5a" stroke="${O}" stroke-width="2.4"/><circle cx="-6" cy="-9" r="2.6" fill="#fff"/><circle cx="6" cy="-7" r="2" fill="#fff"/></g>`;
  // ao nước
  g+=`<g transform="translate(1020 760)"><ellipse rx="120" ry="52" fill="#7fd0f2" stroke="${O}" stroke-width="4"/><ellipse rx="96" ry="36" fill="#9fdcf7"/><ellipse cx="-40" cy="-6" rx="18" ry="9" fill="#6cc566" stroke="${O}" stroke-width="2.4"/><ellipse cx="34" cy="10" rx="15" ry="8" fill="#6cc566" stroke="${O}" stroke-width="2.4"/>${flower(34,6,'#ff9ec0')}<path d="M-70 -14 q10 -4 20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  const items=[];const put=(n,fn,r)=>{let t=0,k=0;while(k<n&&t<1500){t++;const x=30+R()*1540,y=40+R()*830;if(busy(x,y))continue;if(Math.abs(x-1020)<150&&Math.abs(y-760)<70)continue;if(items.some(p=>Math.abs(p[0]-x)<r&&Math.abs(p[1]-y)<r*.8))continue;items.push([x,y,fn]);k++}};
  put(16,(x,y)=>tree(x,y,.9+R()*.4),80);put(18,(x,y)=>pine(x,y,.8+R()*.4),60);put(16,(x,y)=>bush(x,y,.7+R()*.4),55);put(12,(x,y)=>rock(x,y,.6+R()*.5),40);put(14,(x,y)=>mush(x,y),30);
  put(60,(x,y)=>flower(x,y,['#fff','#ff9ec0','#ffd84d','#c9a8ff','#ff8a7a'][R()*5|0]),22);
  items.sort((a,b)=>a[1]-b[1]).forEach(([x,y,fn])=>g+=fn(x|0,y|0));
  return `<svg id="mapsvg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${g}</svg>`}
function worldHTML(){return `<div class="mapwrap" id="mapwrap">${mapSVG()}
  <div class="title"><span><b>Road</b> <b>Map</b></span><small>${CF.sub||'Thế giới Starters của Ms.Uyên'}</small></div>
  <div class="start" style="left:${(CP[0][0]+2)/GW*100}%;top:${(CP[0][1]-14)/GH*100}%">START</div>
  <div class="trophy" style="left:${(CP[CP.length-1][0]-10)/GW*100}%;top:${(CP[CP.length-1][1]-3)/GH*100}%" data-st="board">${PX.pic('1f3c6')}<small>Bảng vàng</small></div>
  ${STATIONS.map((s,i)=>{const [px,py]=at(s.f);const L=px/GW*100,T=py/GH*100;return `<button class="pin ${SW.GAMES[s.id]?'':'soon'}" data-st="${s.id}" style="left:${L}%;top:${T}%"><i class="pinic"><b>${i+1}</b></i><span class="sign ${s.side>0?'r':'l'} ${py<30?'dn':''}">${PX.pic(s.icon)}<span><b>${i+1}. ${esc(s.t)}</b>${SW.GAMES[s.id]?`<small class="en">${s.en}</small>`:'<small>🔒 Sắp ra mắt</small>'}</span></span></button>`}).join('')}
  <img class="walker" id="walker" alt="">
 </div>
 <div class="mapfoot"><span>📚 Đang ôn: <b id="mfU"></b> · <b id="mfN"></b> từ</span><span class="note">Bấm vào cột ghim trên đường để chơi. Đổi unit ở nút 📚 phía trên.</span></div>`}
function placeWalker(f){const w=$('#walker');if(!w)return;const [px,py]=at(f);w.style.left=px/GW*100+'%';w.style.top=py/GH*100+'%'}
function walkTo(f){return new Promise(res=>{const w=$('#walker');const a=heroF,b=f,t0=performance.now(),dur=Math.min(1600,300+Math.abs(b-a)*3000);w.classList.add('walk');
  const step=t=>{const k=Math.min(1,(t-t0)/dur);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;placeWalker(a+(b-a)*e);if(Math.random()<.12)SW.sfx('step');if(k<1)requestAnimationFrame(step);else{w.classList.remove('walk');heroF=f;LS.set(KP+'heroF',f);res()}};requestAnimationFrame(step)})}
function mapFoot(){if(!$('#mfU'))return;$('#mfU').textContent=SW.unitLabel();$('#mfN').textContent=SW.words().length}
let mapReady=false;
function showWorld(){SW.endCur&&SW.endCur();SW.stop();SW.close();$('#game').hidden=true;$('#game').innerHTML='';$('#world').hidden=false;document.body.dataset.scr='world';
  if(!mapReady){$('#world').innerHTML=worldHTML();mapReady=true;
    $('#mapwrap').addEventListener('click',async e=>{const p=e.target.closest('[data-st]');if(!p)return;const id=p.dataset.st;
      if(id==='board'){boardP();return}const s=STATIONS.find(x=>x.id===id);SW.sfx('tap');
      if(!SW.GAMES[s.id]){SW.toast('🔒 <b>'+esc(s.t)+'</b> đang được xây, sắp ra mắt nha!');return}
      await walkTo(s.f);location.hash=id})
    const m3=()=>{const K=1600/GW;SW.map3d&&SW.map3d($('#mapwrap'),{P:PATH.map(p=>[p[0]*K,p[1]*K]),STP:STATIONS.map(s=>{const [x,y]=at(s.f);return[x*K,y*K]})})};
    if(document.readyState==='complete')m3();else addEventListener('load',m3,{once:true})}
  $('#walker').src=SW.hero();placeWalker(heroF);mapFoot();requestAnimationFrame(fitSigns)}
/* tự đặt bảng tên các trạm để không đè lên nhau */
function fitSigns(){const W=$('#mapwrap');if(!W)return;const wr=W.getBoundingClientRect();const boxes=[];
  const hit=(r)=>r.left<wr.left+4||r.right>wr.right-4||r.top<wr.top+4||r.bottom>wr.bottom-4||boxes.some(b=>!(r.right<b.left-4||r.left>b.right+4||r.bottom<b.top-3||r.top>b.bottom+3));
  $$('.pin',W).forEach(p=>boxes.push(p.querySelector('.pinic').getBoundingClientRect()));
  ['.title','.start','.trophy'].forEach(q=>{const e=$(q,W);if(e)boxes.push(e.getBoundingClientRect())});
  const opts=['r','l','r dn','l dn','c up','c dn','r up','l up'];
  const cost=r=>{let c=0;const ov=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));boxes.forEach(b=>c+=ov(r,b));c+=Math.max(0,wr.left-r.left)*r.height*3+Math.max(0,r.right-wr.right)*r.height*3+Math.max(0,wr.top-r.top)*r.width*3+Math.max(0,r.bottom-wr.bottom)*r.width*3;return c};
  $$('.pin',W).forEach(p=>{const sg=p.querySelector('.sign');let best=null,bc=1e18;for(const o of opts){sg.className='sign '+o;const r=sg.getBoundingClientRect();if(!hit(r)){best=o;break}const c=cost(r);if(c<bc){bc=c;best=o}}sg.className='sign '+best;boxes.push(sg.getBoundingClientRect())})}
window.addEventListener('resize',()=>{if(!$('#world').hidden)fitSigns()});
document.addEventListener('sw:units',mapFoot);document.addEventListener('sw:hero',()=>{const w=$('#walker');if(w)w.src=SW.hero()});
function boardP(){const d=LS.get(TKEY(),{pts:{}});const L=Object.entries(d.pts||{}).sort((a,b)=>b[1]-a[1]);SW.sfx('win');
  SW.modal(`<div class="mh"><h3>🏆 Bảng vàng hôm nay</h3><button class="pb sm" data-close>✕</button></div>${L.length?`<ol class="gold">${L.map(([n,p],i)=>`<li><b>${i<3?['🥇','🥈','🥉'][i]:i+1+'.'}</b> ${esc(n)} <span>${p} ⭐</span></li>`).join('')}</ol>`:`<p class="note">Chọn “Lớp đông” ở cổng vào bài để có bảng điểm cả lớp. Mỗi câu đúng, bạn đang tới lượt được +1 ⭐.</p>`}`)}

/* ===================== KHUNG GAME ===================== */
SW.GAMES={};
SW.gspd=()=>({.7:'🐢',1:'',1.4:'🐇'})[ST.gs];
/* màn chọn level của 1 game */
SW.endCur=function(){if(SW.cur&&SW.GAMES[SW.cur.id]){try{SW.GAMES[SW.cur.id].stop()}catch(e){}}SW.cur=null};
SW.intro=function(id){const G=SW.GAMES[id];if(!G){showWorld();return}SW.endCur();SW.stop();SW.close();
  $('#world').hidden=true;const g=$('#game');g.hidden=false;document.body.dataset.scr='game';
  const st=STATIONS.find(s=>s.id===id);const done=LS.get(KP+'done-'+id,{});
  g.innerHTML=`<div class="intro ${id}"><div class="ihead"><img class="pxi big bob" src="${PX.cast(G.host,'happy')}"><div><h1 class="ptitle">${G.en}</h1><h2>${esc(G.title)}</h2><p>${G.story}</p></div></div>
   <div class="irow"><span class="chip">📚 ${esc(SW.unitLabel())} · ${SW.words().length} từ</span><button class="pb sm" id="iU">Đổi unit</button>
   <span class="chip">⏱ Tốc độ game:</span><div class="seg sm" id="gsSeg">${[[1.4,'🐢 Thong thả'],[1,'Vừa'],[.7,'🐇 Nhanh']].map(([v,t])=>`<button data-g="${v}" class="${ST.gs==v?'on':''}">${t}</button>`).join('')}</div></div>
   <div class="levels">${G.levels.map((L,i)=>`<button class="lv" data-lv="${i}"><span class="lvn">LEVEL ${i+1}</span><b>${esc(L.t)}</b><small>${L.d}</small><span class="stars">${'★'.repeat(done[i]||0)}${'☆'.repeat(3-(done[i]||0))}</span></button>`).join('')}</div>
   <div class="row"><button class="pb" id="iBack">← Về bản đồ</button></div></div>`;
  $('#iU').onclick=()=>{unitsP();const re=()=>{document.removeEventListener('sw:units',re);$('.intro .chip').textContent='📚 '+SW.unitLabel()+' · '+SW.words().length+' từ'};document.addEventListener('sw:units',re)};
  $('#iBack').onclick=()=>location.hash='';
  $('#gsSeg').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;ST.gs=+b.dataset.g;save();$$('#gsSeg button').forEach(x=>x.classList.toggle('on',x===b))};
  g.querySelector('.levels').onclick=e=>{const b=e.target.closest('[data-lv]');if(!b)return;if(!SW.words().length){SW.toast('Chị chọn ít nhất 1 unit nha 📚');unitsP();return}SW.sfx('coin');SW.play(id,+b.dataset.lv)}};
SW.play=function(id,lv){const G=SW.GAMES[id];SW.endCur();SW.cur={id,lv};const g=$('#game');g.innerHTML=`<div class="gbar"><button class="pb sm" id="gBack">← Thoát</button><b class="ptitle sm">${G.en}</b><span class="chip">LEVEL ${lv+1} · ${esc(G.levels[lv].t)}</span><span class="sp"></span><span id="hud"></span></div><div class="stage ${id}" id="stage"></div>`;
  $('#gBack').onclick=()=>{SW.stop();G.stop&&G.stop();SW.intro(id)};G.start($('#stage'),lv)};
/* kết thúc level: stars 0–3 */
SW.finish=function(stars,msg,extra){const {id,lv}=SW.cur;const G=SW.GAMES[id];const done=LS.get(KP+'done-'+id,{});if(stars>(done[lv]||0)){done[lv]=stars;LS.set(KP+'done-'+id,done)}
  if(stars>0){SW.sfx('win');SW.confetti(60)}else SW.sfx('lose');
  const b=SW.modal(`<div class="win"><img class="pxi big ${stars?'bob':''}" src="${SW.hero(stars?'happy':'sad')}"><div class="bigstars">${'★'.repeat(stars)}<span>${'★'.repeat(3-stars)}</span></div><h3>${msg}</h3>${extra||''}
   <div class="row" style="justify-content:center"><button class="pb" data-w="again">↺ Chơi lại</button>${lv<G.levels.length-1?`<button class="pb go" data-w="next">Level ${lv+2} ▶</button>`:''}<button class="pb" data-w="map">🗺️ Bản đồ</button></div></div>`,'center');
  b.onclick=e=>{const w=e.target.closest('[data-w]');if(!w)return;SW.close();if(w.dataset.w==='again')SW.play(id,lv);else if(w.dataset.w==='next')SW.play(id,lv+1);else location.hash=''}};
/* đồng hồ đếm ngược dùng trong game (nhân tốc độ game) */
SW.timer=function(sec,onTick,onEnd){sec=sec*ST.gs;const t0=Date.now();let stop=false;const it=setInterval(()=>{if(stop)return;const l=sec-(Date.now()-t0)/1000;onTick&&onTick(Math.max(0,l),sec);if(l<=0){clearInterval(it);stop=true;onEnd&&onEnd()}},200);return{stop(){stop=true;clearInterval(it)},left(){return Math.max(0,sec-(Date.now()-t0)/1000)}}};

function route(){const id=location.hash.slice(1);if(id&&SW.GAMES[id])SW.intro(id);else showWorld()}
window.addEventListener('hashchange',route);
window.addEventListener('load',route);
})();
