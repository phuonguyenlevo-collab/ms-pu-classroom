/* 🏥 MY HOSPITAL (id 'doctor', thay Little Doctor – 25/12/2026 chị dặn: giống game nhà hàng, nhiều khoa, chữa tận tay, bận rộn, cày level)
   8 khoa × 5 ngày = 40 level. Bệnh nhân tới liên tục → bấm chọn → chữa từng bước (chọn đúng dụng cụ rồi tự tay làm) → nằm nghỉ → khám lại → thu tiền → dọn giường.
   Hình: hosp-art.js (HA) · cận cảnh + thao tác: hosp-care.js (HC) · câu chữ: hosp-data.js (SW_HOSP). Lưu localStorage <kp>hosp-<lớp|tên>. */
(function(){
const {$,$$,esc,shuffle,pick,LS}=SW;const {R,P,C,E,G,S:St}=GA;const {I,T}=HA;const D=SW_HOSP,{TOOL,DX,CASE,DEPT,DAY,DAYN,SHOP,N}=D;
const LID=(SW.cfg&&SW.cfg.lid)||'sw-starters',KP=(SW.cfg&&SW.cfg.kp)||'sw-',TIER=/flyers/.test(LID)?'f':/movers/.test(LID)?'m':'s';
const say=(t,w)=>SW.say(t,w),rnd=(a,b)=>a+Math.random()*(b-a),K='#1f1a17';const GPW=SW.hsh('pc2026');
/* ================= LƯU ================= */
const skey=()=>KP+'hosp-'+(window.PU_MODE==='group'?'L-'+(window.PU_CLASS||''):'S-'+(window.PU_STUDENT||''));
const DEF=()=>({coins:0,exp:0,st:{},up:{},open:0,seen:{},cured:0,last:'0-0'});let V=DEF();
const load=()=>{V=Object.assign(DEF(),LS.get(skey(),{}))},save=()=>LS.set(skey(),V);
const rank=()=>Math.floor(V.exp/100)+1;const up=k=>V.up[k]||0;
const dOpen=i=>V.open||i===0||V.exp>=DEPT[i].need;const lOpen=(i,d)=>dOpen(i)&&(V.open||d===0||(V.st[i+'-'+(d-1)]||0)>0);
const hName=()=>((SW.myName&&SW.myName())||'').replace(/"/g,'').trim()||'MY';
const title=()=>{const n=hName();return n==='MY'?'MY HOSPITAL':n+'’S HOSPITAL'};
const cn=`<svg class="hp-cn" viewBox="-20 -20 40 40">${HA.coin(0,0,17)}</svg>`;const ic=(k,c)=>`<svg class="${c||'hp-ic'}" viewBox="-56 -56 112 112">${k==='bed'?I.bed:k==='amb'?I.amb(.9):I[k]||''}</svg>`;
/* em trong bộ đồ y tá / bác sĩ */
const me=(role,face)=>{const a=Object.assign({},(window.GZ&&GZ.load())||HA.DOC);const w=role==='nurse'?{top:'polo',topC:'#8fdcff',top2:'#fff',pantsC:'#8fdcff',bottom:a.bottom==='skirt'||a.bottom==='dress'?'skirt':'pants',shoe:'#fff'}:{top:'jacket',topC:'#ffffff',top2:'#8fdcff',bottom:'pants',pantsC:'#3567c9',shoe:'#1f1a17'};return Object.assign(a,w,{hat:'',face:face||'happy',build:undefined,acc:(a.acc||[]).filter(x=>!['bag','backpack','sunglasses'].includes(x))})};
const meFig=(role,x,y,h,o={})=>GA.fig(me(role,o.face),x,y,h,Object.assign({mid:role==='nurse'?HA.X.cap:HA.X.steth},o));
/* ================= BỆNH NHÂN ================= */
const NM=['Anna','Ben','Lucy','Tom','Mai','Nick','Sue','Bill','Grace','Hugo','Eva','Sam','Kim','Alex','Jill','Mark','Lan','Pat','Nam','Vicky'];
const HR={g:['long','bob','pig','braids','wavy','pony','bun','curly'],b:['boy','messy','spiky','curtain','bowl','side']};
const GIRL=new Set(['Anna','Lucy','Mai','Sue','Grace','Eva','Kim','Jill','Lan','Vicky']);
let uid=0,bag=[];
function patient(k,urg){const c=CASE[k];if(!bag.length)bag=shuffle(NM);const n=bag.pop(),g=GIRL.has(n);const old=Math.random()<.18;
 const o={skin:pick(['#ffe2cc','#f8d1b0','#e8b48c','#ffe2cc']),hair:pick(g?HR.g:HR.b),hairC:old?'#d9dde3':pick(['#1f1a17','#4a3326','#8a5a32','#c98a4a']),top:pick(['tee','heart','stripe','polo']),topC:pick(['#ffd23f','#ff8a2b','#ff8fb3','#b48cf2','#5bc0eb','#7bd08a']),top2:'#ffffff',bottom:g&&Math.random()<.5?'skirt':'shorts',pantsC:pick(['#3567c9','#ff8fb3','#7a9a5a','#8a5a9a']),shoe:pick(['#ffffff','#e8453c','#ffd23f']),face:c.look==='wow'?'wow':'sad',acc:k==='cantsee'?[]:old||Math.random()<.15?['glasses']:[]};
 if(old&&g)o.hair='curly';const s=S;const pat=s.C.pat*(urg?.62:1)*SW.st.gs*(1+.18*up('ac')+.12*up('fish'));
 return{id:++uid,k,n,o,v:c.v,look:c.look,urg,pat,wait:pat,state:'queue',done:[],i:0,miss:0,steps:c.st.map(x=>x==='dx'?['dx']:x),bay:-1,rest:0}}
/* ================= VÒNG CHƠI ================= */
let S=null;const PORT=()=>innerHeight>innerWidth*1.12;
const cell=()=>710/S.nb,bs=()=>Math.min(.84,cell()/238),bx=i=>478+cell()*(i+.5),BY=572;
function stop(){if(!S)return;S.dead=1;clearInterval(S.tm);closeCare(1);document.body.classList.remove('hp-day');S=null}
function pool(di,d){const m=DAY[d];let a=[];if(di===7){a=Object.keys(CASE).filter(k=>k!=='fine');const kk=shuffle(a).slice(0,6+d*3);return()=>pick(kk)}
 const cs=DEPT[di].cs.slice(0,m.k),old=DEPT.slice(0,di).flatMap(x=>x.cs).filter(x=>!DEPT[di].cs.includes(x));let q=[];
 return()=>{if(old.length&&Math.random()<m.mix)return pick(old);if(!q.length)q=shuffle(cs);return q.pop()}}
function start(el,lv){load();const di=Math.floor(lv/5),d=lv%5,Q=DEPT[di],C0=DAY[d];const nb=2+up('bed')+(d>2?0:0),ns=3+up('chair');
 S={lv,di,d,Q,C:C0,nb,ns,N:C0.n+(di===7?1:0),nxt:pool(di,d),out:0,came:0,cured:0,lost:0,miss:0,coins:0,exp:0,q:Array(ns).fill(null),bays:Array(nb).fill(0).map(()=>({p:null,dirty:0})),t:0,next:1.2,cur:null,pause:0,back:[],urgAt:new Set(shuffle([...Array(C0.n).keys()].slice(1)).slice(0,di===7?C0.urg+1+Math.floor(d/2):C0.urg)),learnt:new Set()};
 V.last=di+'-'+d;save();document.body.dataset.scr='game';document.body.classList.add('hp-day');
 const pt=PORT();S.pt=pt;const T0=Q.n;const base=HA.wards(Q.id,V.up,{t:T0});
 const L=`<g data-l="bays"></g><g data-l="q"></g><g data-l="fx"></g>`;
 el.innerHTML=`<div class="hp-bar"><span class="hp-pill g" id="hC"></span><span class="hp-pill y" id="hM"></span><span class="hp-pill" id="hE"></span><span style="flex:1"></span><button class="pb sm" id="hB">📖 Words</button><button class="pb sm" id="hP">⏸</button></div>
  <div class="hp-hall ${pt?'pt':''}">${pt?`<svg id="hS" viewBox="0 0 760 1096"><defs><clipPath id="cA"><rect x="440" y="36" width="760" height="560"/></clipPath><clipPath id="cB"><rect x="0" y="236" width="440" height="312"/></clipPath></defs><g transform="translate(-440 -36)" clip-path="url(#cA)"><g pointer-events="none">${base}</g><g data-l="bays"></g><g data-l="meA"></g><g data-l="fx"></g></g><g transform="translate(0 564) scale(1.727) translate(0 -236)" clip-path="url(#cB)"><g pointer-events="none">${base}</g><g data-l="q"></g></g><path d="M0 562 H760" stroke="${K}" stroke-width="8"/></svg>`:`<svg id="hS" viewBox="0 0 1200 600"><g pointer-events="none">${base}</g>${L.replace('<g data-l="q">','<g data-l="meA"></g><g data-l="q">')}</svg>`}</div>
  <div class="hp-tip" id="hT"></div><div class="hp-care" id="hcBox" hidden></div>`;
 S.svg=$('#hS');S.l=k=>S.svg.querySelector(`[data-l="${k}"]`);S.x=440;
 S.svg.onclick=e=>{const g=e.target.closest('[data-pt],[data-bay]');if(!g||!S||S.pause)return;if(g.dataset.pt)tapP(+g.dataset.pt);else clean(+g.dataset.bay)};
 $('#hP').onclick=pause;$('#hB').onclick=()=>{S.pause=1;book(()=>{if(S)S.pause=0})};
 S.bays.forEach((b,i)=>drawBay(i));drawMe();hud();say(N.hi,'h');tip('Tap a patient in the waiting room.');
 let last=performance.now();S.tm=setInterval(()=>{const n=performance.now(),dt=Math.min(.5,(n-last)/1000);last=n;if(S&&!S.pause&&!document.hidden)step(dt)},120)}
const tip=(t,c)=>{const e=$('#hT');if(e){e.textContent=t;e.className='hp-tip '+(c||'')}};
function hud(){if(!$('#hC'))return;$('#hC').innerHTML=`🙂 <b>${S.cured}</b> / ${S.N} patients${S.lost?` · 😞 ${S.lost}`:''}`;$('#hM').innerHTML=`${cn}<b>${S.coins}</b>`;$('#hE').innerHTML=`⭐ <b>${S.exp}</b> EXP`}
const alive=s=>S===s&&!s.dead;
const inQ=()=>S.q.filter(Boolean),all=()=>[...inQ(),...S.bays.map(b=>b.p).filter(Boolean)];
function step(dt){const s=S;s.t+=dt;
 /* người mới tới: phòng vắng thì tới sớm hơn */
 if(s.came<s.N){s.next-=dt*(all().length<=1?2.2:1);const i=s.q.indexOf(null);if(s.next<=0&&i>=0){const urg=s.urgAt.has(s.came);const p=patient(s.nxt(),urg);s.came++;s.q[i]=p;p.seat=i;s.next=s.came===1?5:s.C.gap*SW.st.gs*rnd(.85,1.15);drawQ();SW.sfx('door');if(urg){SW.toast('🚑 <b>Emergency!</b> Help '+esc(p.n)+' first!',2600);if(!s.cur)say(N.urg,'b');siren()}}}
 s.q.forEach((p,i)=>{if(!p)return;p.wait-=dt;barQ(p);if(p.wait<=0){s.q[i]=null;leave(p)}});
 s.bays.forEach((b,i)=>{const p=b.p;if(!p)return;if(p.state==='rest'){p.rest+=dt/p.restT;if(p.rest>=1){p.rest=1;p.state='ready';p.wait=p.pat;drawBay(i);SW.sfx('ding');if(!s.cur)say(N.ready,'hb'[p.id%2]);else SW.toast(`💚 <b>${esc(p.n)}</b> feels great! Check again.`,1800)}else barB(i)}
  else if(s.cur!==p){p.wait-=dt*(p.state==='ready'?.35:.6);barB(i);if(p.wait<=0){b.p=null;b.dirty=0;drawBay(i);leave(p)}}
  if(b.dirty&&up('robot')){b.dirty+=dt;if(b.dirty>4){b.dirty=0;drawBay(i);SW.sfx('pop')}}});
 if(s.cur)faces();
 if(!s.end&&s.came>=s.N&&!all().length&&!s.cur){s.end=1;setTimeout(()=>alive(s)&&finish(),900)}}
function siren(){try{SW.sfx('tick');setTimeout(()=>SW.sfx('ding'),150);setTimeout(()=>SW.sfx('ding'),500)}catch(e){}const f=document.createElement('div');f.className='hp-red';$('.hp-hall').appendChild(f);setTimeout(()=>f.remove(),2200)}
function leave(p){S.lost++;S.miss++;SW.bad();SW.sfx('lose');SW.toast(`😞 <b>${esc(p.n)}</b> couldn’t wait and went home.`,2200);if(!S.cur)say(N.late,'hb'[p.id%2]);drawQ();hud()}
/* ---- vẽ hàng chờ, giường ---- */
const bar=(x,y,w,v,id,ht=13)=>`<g>${R(x-w/2,y,w,ht,'#fff',ht/2,3)}<rect data-b="${id}" x="${x-w/2+3}" y="${y+3}" width="${Math.max(3,(w-6)*v)}" height="${ht-6}" rx="${(ht-6)/2}" fill="${col(v)}"/></g>`;const col=v=>v<.3?'#f0433a':v<.6?'#ffab2e':'#34c46f';
const setBar=(id,v,w)=>{const r=S.svg.querySelector(`[data-b="${id}"]`);if(r){r.setAttribute('width',Math.max(3,(w-6)*v));r.setAttribute('fill',col(v))}};
const ICN={fever:'thermo',cold:'tissue',fine:'steth',vaccine:'syringe',headache:'tablets',stomach:'medicine',cough:'syrup',teeth:'brush',cavity:'tooth',badtooth:'pliers',ankle:'crutches',brokenarm:'sling',brokenleg:'cast',redeye:'drops',fly:'torch',cantsee:'glasses',earache:'eardrops',bead:'torch',throat:'spray',cut:'plaster',burn:'cream',sting:'tweezers',deep:'needle'};
function drawQ(){const g=S.l('q');g.innerHTML=S.q.map((p,i)=>{if(!p)return'';const x=HA.seatX(i);return`<g data-pt="${p.id}" class="hp-p ${p.in?'':'in'}">${GA.fig(p.o,x,488,166,{sit:1,mid:HC.ex(p),l:p.look==='sad'||p.look==='cheek'?'cheek':'down'})}<g class="hp-b">${P(`M${x-7} 316 L${x} 328 L${x+7} 316Z`,p.urg?'#ffd2cc':'#fff',3)}${R(x-31,272,62,46,p.urg?'#ffd2cc':'#fff',14,3)}<path d="M${x-7} 315.500 h14" stroke="${p.urg?'#ffd2cc':'#fff'}" stroke-width="4"/>${G(x,295,.36,I[ICN[p.k]]||I.steth)}</g>${p.urg?R(x-33,250,66,20,'#c8161d',10,3)+T(x,265,'URGENT',14,'#fff'):''}${bar(x,494,62,p.wait/p.pat,'q'+p.id)}<rect x="${x-41}" y="250" width="82" height="262" fill="transparent"/></g>`}).join('');S.q.forEach(p=>p&&(p.in=1))}
const barQ=p=>setBar('q'+p.id,Math.max(0,p.wait/p.pat),62);
const BC=['#5bc0eb','#ff8fb3','#ffd23f','#7bd08a','#b48cf2'];
function drawBay(i){const L=S.l('bays');let g=L.querySelector(`[data-i="${i}"]`);if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.dataset.i=i;L.appendChild(g)}
 const b=S.bays[i],p=b.p,x=bx(i),s=bs(),k=HA.bayKind(S.Q.id);const top=BY-(k==='bed'?232:k==='dental'?238:226)*s;const po=p&&Object.assign({},p.o,{face:p.state==='ready'?'laugh':p.state==='rest'?'ok':'sad'});
 g.innerHTML=`<g ${p?`data-pt="${p.id}"`:b.dirty?`data-bay="${i}"`:''} class="${p||b.dirty?'hp-p':''}">${HA.bay(k,x,BY,s,{p:po,ex:p?HC.ex(p)+(p.state==='ready'?HA.X.stars:''):'',c:BC[i%5],n:i+1,dirty:b.dirty,on:p&&S.cur===p,cur:{nurse:'#bfe9e5',doctor:'#c7dcf7',aid:'#f9d3cd',bones:'#dcd0f5',er:'#f3c4c4'}[S.Q.id]})}
  ${p?(()=>{const y=top-30;const st=p.state;const lb=st==='ready'?'CHECK AGAIN!':st==='rest'?'RESTING':S.cur===p?'':'HELP ME!';const w=Math.min(150,cell()-12);return(lb?R(x-w/2,y-30,w,28,st==='ready'?'#34c46f':st==='rest'?'#d9ecff':'#ffd23f',14,3)+T(x,y-10,lb,w<130?15:18,st==='ready'?'#fff':K):'')+HA.heart(x-w/2+4,y+11,.85,col(hp(p)))+bar(x+8,y+3,w-22,hp(p),'b'+i,17)})():b.dirty?R(x-58,top-34,116,30,'#ffe58a',14,3)+T(x,top-13,'🧽 CLEAN IT',17):''}
  ${p||b.dirty?`<rect x="${x-cell()/2+2}" y="${top-64}" width="${cell()-4}" height="${BY-top+80}" fill="transparent"/>`:''}</g>`}
/* cây sức khoẻ: tăng theo bước chữa, đầy khi nghỉ xong */
const hp=p=>p.state==='ready'?1:p.state==='rest'?.65+.35*p.rest:.12+.53*(p.i/p.steps.length);
const barB=i=>{const p=S.bays[i].p;if(p){const w=Math.min(150,cell()-12)-22;const v=p.state==='rest'?hp(p):p.state==='ready'?1:hp(p);setBar('b'+i,v,w);if(p.state!=='rest'&&p.wait/p.pat<.25){const g=S.svg.querySelector(`[data-l="bays"] [data-i="${i}"] .hp-p`);g&&g.classList.add('late')}}};
function drawMe(x){const g=S.l('meA');if(!g)return;if(x!=null)S.x=x;if(!g.firstChild)g.innerHTML=`<g class="hp-me">${meFig(S.Q.role,0,0,172)}</g>`;const m=g.firstChild;m.style.transform=`translate(${S.pt?Math.max(500,S.x):S.x}px,592px)`;g.setAttribute('pointer-events','none')}
/* ---- bấm bệnh nhân ---- */
function tapP(id){const p=all().find(x=>x.id===id);if(!p||S.cur)return;SW.sfx('tap');
 if(p.state==='queue'){const i=S.bays.findIndex(b=>!b.p&&!b.dirty);if(i<0){SW.sfx('no');const dt=S.bays.some(b=>b.dirty);tip(dt?'Clean a dirty bed first!':'All the beds are full. Finish with another patient first!','bad');say(dt?N.dirty:N.nobed,'b');return}
  S.q[p.seat]=null;p.state='bay';p.bay=i;S.bays[i].p=p;p.wait=Math.min(p.pat,p.wait+p.pat*.25);drawQ();drawBay(i);drawMe(Math.max(470,bx(i)-cell()*.46));SW.sfx('step');const s=S;setTimeout(()=>alive(s)&&S.bays[i].p===p&&!S.cur&&care(p),480);return}
 if(p.state==='rest'){tip(`${p.n} is resting. Help another patient!`);SW.toast('😴 Shh! '+esc(p.n)+' is resting.',1200);return}
 drawMe(Math.max(470,bx(p.bay)-cell()*.46));care(p)}
function clean(i){const b=S.bays[i];if(!b.dirty)return;b.dirty=0;SW.sfx('splash');const f=S.l('fx');for(let k=0;k<9;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',bx(i)+rnd(-60,60));c.setAttribute('cy',BY-rnd(30,170));c.setAttribute('r',rnd(6,16));c.setAttribute('fill','#fff');c.setAttribute('stroke',K);c.setAttribute('stroke-width',2.5);c.setAttribute('class','hp-bb');f.appendChild(c);setTimeout(()=>c.remove(),700)}drawBay(i);S.coins+=2;hud()}
function pause(){if(!S)return;S.pause=1;const s=S;const b=SW.modal(`<div style="text-align:center"><h3>⏸ Paused</h3><p>The patients are waiting for you!</p><button class="hp-btn go" id="pG">▶ Go on</button></div>`);const go=()=>{SW.close()};$('#pG',b).onclick=go;const o=new MutationObserver(()=>{if(!$('#ov').classList.contains('on')){o.disconnect();if(alive(s))s.pause=0}});o.observe($('#ov'),{attributes:true})}
/* ================= CẬN CẢNH CHỮA BỆNH ================= */
let api=null;
function closeCare(q){if(api){api.dead=1;api.kill&&api.kill();api=null}if(!S)return;const p=S.cur;S.cur=null;const b=$('#hcBox');if(b){b.hidden=true;b.innerHTML=''}if(!q&&p&&p.bay>=0)drawBay(p.bay);document.body.classList.remove('hp-on')}
function care(p){if(S.cur)return;const s=S;S.cur=p;const c=CASE[p.k];const B=$('#hcBox');B.hidden=false;document.body.classList.add('hp-on');drawBay(p.bay);
 B.innerHTML=`<div class="hc-top"><button class="pb sm" id="hcX">← Room</button><div class="hc-who"><svg viewBox="0 0 132 132" class="hc-f">${HA.head(p.o,66,66,132,HC.ex(p))}</svg><div class="hc-say"><b>${esc(p.n)}</b><button id="hcS">🔊 ${esc(c.say[TIER])}</button></div></div><div class="hc-q" id="hcQ"></div></div>
  <div class="hc-main"><div class="hc-view"><svg id="hcV" viewBox="0 0 800 500"></svg><div class="hc-how" id="hcH"></div></div>
  <div class="hc-side"><div class="hc-ins" id="hcI"></div><div class="hc-word" id="hcW"></div><div class="hc-tray" id="hcT"></div><div class="hc-dots" id="hcD"></div></div></div>`;
 $('#hcX').onclick=()=>{SW.sfx('tap');closeCare()};$('#hcS').onclick=()=>say(c.say[TIER],'hb'[p.id%2]);
 api={svg:$('#hcV'),p,T:TIER,fast:(TIER==='s'?1:TIER==='m'?1.12:1.25)*(1+S.d*.06)/Math.max(.8,Math.min(1.3,SW.st.gs)),miss:n=>{p.miss+=n>1?1:.5;S.miss+=.5},opts,lens};const a=api;
 faces();scene(p);
 if(p.state==='ready'){recheck(p,a);return}
 const go=()=>{if(a.dead||!alive(s))return;next(p,a)};
 if(!p.told){p.told=1;$('#hcI').innerHTML=`<b>Listen to ${esc(p.n)}…</b>`;dots(p);Promise.race([say(c.say[TIER],'hb'[p.id%2]),new Promise(r=>setTimeout(r,5200))]).then(()=>setTimeout(go,150))}else go()}
const scene=(p,cam)=>{const v=$('#hcV');if(v)v.innerHTML=HC.scene(p,cam)};
function faces(){const q=$('#hcQ');if(!q)return;const L=all().filter(p=>p!==S.cur&&p.state!=='rest');const sig=L.map(p=>p.id+p.state).join();if(q.dataset.s!==sig){q.dataset.s=sig;q.innerHTML=L.map(p=>`<span class="hc-m ${p.state==='ready'?'rd':''}"><svg viewBox="0 0 132 132">${HA.head(p.o,66,66,132)}</svg><i><u data-f="${p.id}"></u></i></span>`).join('')}
 L.forEach(p=>{const u=q.querySelector(`[data-f="${p.id}"]`);if(u){const v=Math.max(0,p.wait/p.pat);u.style.width=v*100+'%';u.style.background=col(v);u.closest('.hc-m').classList.toggle('late',v<.25)}})}
const dots=p=>{const d=$('#hcD');if(d)d.innerHTML=p.steps.map((x,i)=>`<i class="${i<p.i?'ok':i===p.i?'on':''}">${i<p.i?'✓':i+1}</i>`).join('')};
/* ô đáp án 2 trên 2 dưới (đo mắt, chẩn đoán) */
function opts(list,ans,cb){const t=$('#hcT');if(!t)return;t.className='hc-tray q';t.innerHTML=list.map((x,i)=>`<button class="hc-o" data-v="${esc(x)}"><s>${'ABCD'[i]}</s>${esc(x)}</button>`).join('');let lk=0;t.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||lk||b.disabled)return;if(b.dataset.v===ans){lk=1;b.classList.add('ok');SW.good();SW.sfx('ok');t.onclick=null;cb(true)}else{b.classList.add('bad');b.disabled=true;SW.bad();SW.sfx('no');api&&api.miss(2);cb(false)}}}
function lens(L,pickF,ok){const t=$('#hcT');t.className='hc-tray q';t.innerHTML=L.map((x,i)=>`<button class="hc-t" data-i="${i}"><svg viewBox="-56 -40 112 80">${x.ic}</svg><b>${x.t}</b></button>`).join('')+`<button class="hp-btn go" data-ok>✔ These are clear!</button>`;t.onclick=e=>{const b=e.target.closest('[data-i]');if(b){$$('.hc-t',t).forEach(x=>x.classList.toggle('sel',x===b));pickF(+b.dataset.i)}else if(e.target.closest('[data-ok]'))ok()}}
function word(k){const w=TOOL[k];S.learnt.add(k);V.seen[k]=(V.seen[k]||0)+1;const e=$('#hcW');if(!e)return;e.innerHTML=`${ic(k)}<div><b>${esc(w[0])}</b><small>${w[1]}</small><i>${esc(w[2])}</i></div>`;card(1)}
const card=on=>{const e=$('#hcW');if(e)e.classList.toggle('on',!!on)};
const how=t=>{const e=$('#hcH');if(e){e.textContent=t||'';e.classList.toggle('on',!!t)}};
/* khay dụng cụ: 1 đúng + nhiều cái gây nhiễu (ưu tiên dụng cụ cùng khoa) */
function tray(p,k){const n=Math.min(8,({s:4,m:5,f:6})[TIER]+(S.d>1?1:0)+(S.d>3?1:0));const same=new Set(CASE[p.k].st.filter(x=>x!=='dx').map(x=>x[0]));S.Q.cs.forEach(c=>CASE[c].st.forEach(x=>x!=='dx'&&same.add(x[0])));const twin={water:['wash','tea'],wash:['water'],tea:['water'],medicine:['syrup','tablets','vitc'],syrup:['medicine','tablets'],tablets:['medicine','syrup','vitc'],vitc:['tablets','medicine'],tissue:['cotton'],cotton:['tissue','bud'],bud:['cotton'],drops:['eardrops'],eardrops:['drops'],pliers:['tweezers'],plaster:['bandage'],bandage:['plaster','cast'],cast:['bandage']}[k]||[];
 const bad=TIER==='f'&&S.d>2?[]:twin;const A=shuffle([...same].filter(x=>x!==k&&!bad.includes(x))),O=shuffle(Object.keys(TOOL).filter(x=>x!==k&&!same.has(x)&&!bad.includes(x)));return shuffle([k,...A.concat(O).slice(0,n-1)])}
async function next(p,a){if(a.dead)return;if(p.i>=p.steps.length)return rest(p,a);dots(p);how('');card(0);const st=p.steps[p.i];
 if(st[0]==='dx')return diag(p,a);
 const[k,kind,o]=[st[0],st[1],Object.assign({},st[2])];scene(p,p.v==='body'?HC.camOf(kind,o):null);const txt=D.order(k,TIER);const hide=S.d>=3;
 const ins=(full)=>{$('#hcI').innerHTML=`<button class="hc-sp" id="hcL">🔊</button><b>${full?esc(txt):'Listen and choose!'}</b>`;$('#hcL').onclick=()=>say(txt,'h')};ins(!hide);say(txt,'h');
 const t=$('#hcT');t.className='hc-tray';t.innerHTML=tray(p,k).map(x=>`<button class="hc-t" data-k="${x}">${ic(x)}<b>${esc(TOOL[x][0])}</b></button>`).join('');
 let lk=0;a.t={kind:'tool',k};t.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b||lk||b.disabled)return;const x=b.dataset.k;
  if(x!==k){b.classList.add('bad');b.disabled=true;p.miss++;S.miss++;p.wait-=p.pat*.04;SW.bad();SW.sfx('no');SW.toast(`That’s ${/s$/.test(TOOL[x][0])||/water|tea|cream|medicine|wool|vitamin|syrup|spray/.test(TOOL[x][0])?'':/^[aeiouX]/.test(TOOL[x][0])?'an ':'a '}<b>${esc(TOOL[x][0])}</b>. Try again!`,1500);ins(1);return}
  lk=1;b.classList.add('ok');$$('.hc-t',t).forEach(z=>z!==b&&z.classList.add('off'));SW.sfx('ok');if(!p.miss)SW.good();word(k);say(TOOL[k][0],'b');how((HC.SPH||{})[o.sp]||HC.HOW[kind]);if(kind!=='chart'&&kind!=='lens')setTimeout(()=>{if(!a.dead&&p.i<p.steps.length&&p.steps[p.i]===st)t.innerHTML=''},420);if(innerWidth<innerHeight)$('.hc-view').scrollIntoView({block:'nearest'});
  if(kind==='chart'||kind==='lens'){t.innerHTML='';$('#hcI').innerHTML=`<b>${kind==='chart'?N.see:N.clear}</b>`}
  await HC.act(a,k,kind,o);if(a.dead)return;p.done.push(k);p.i++;how('');scene(p,p.v==='body'?HC.camOf(kind,o):null);if(kind==='gauge'&&k==='syringe')say(N.brave,'b');faceUp(p);setTimeout(()=>next(p,a),kind==='gauge'?700:260)}}
const faceUp=p=>{const f=$('.hc-f');if(f)f.innerHTML=HA.head(Object.assign({},p.o,{face:HC.mood(p)}),66,66,132,HC.ex(p))};
/* chẩn đoán: y tá so nhiệt độ, bác sĩ chọn câu đúng */
function diag(p,a){const c=CASE[p.k];scene(p);const tmp=p.temp;let top=`<b>${N.dx}</b>`;
 if(tmp){const g=tmp>39,m=tmp>37.5;top=`<b>${tmp}°C is ${TIER==='s'?(g?'very high!':m?'a little high.':'OK.'):g?'greater than 39°C.':m?'greater than 37.5°C, but less than 39°C.':'less than 37.5°C.'} ${N.dx}</b>`}
 $('#hcI').innerHTML=`<button class="hc-sp" id="hcL">🔊</button>${top}`;const L=()=>say(N.dx,'h');$('#hcL').onclick=L;L();a.t={kind:'dx',ans:DX[c.dx][0]};
 if(tmp){const v=$('#hcV');v.insertAdjacentHTML('beforeend',`<g>${HA.bigThermo(690,60,300,tmp)}</g>`)}
 const L2=TIER==='s'&&S.d<2?[c.dx,c.wrong[0]]:[c.dx,...c.wrong,...(TIER==='f'?[pick(Object.keys(DX).filter(x=>x!==c.dx&&!c.wrong.includes(x)))]:[])];
 opts(shuffle(L2).map(x=>DX[x][0]),DX[c.dx][0],ok=>{if(!ok)return;const i0=p.i;setTimeout(()=>{if(!a.dead&&p.i===i0)$('#hcT').innerHTML=''},380);const d=DX[c.dx];const e=$('#hcW');e.innerHTML=`<div><b>${esc(d[0])}</b><small>${d[1]}</small><i>${esc(d[2])}</i></div>`;card(1);V.seen['dx-'+c.dx]=1;say(d[0],'h').then(()=>setTimeout(()=>{if(a.dead)return;p.done.push('dx');p.i++;next(p,a)},120))})}
function rest(p,a){dots(p);const c=CASE[p.k];card(0);p.state='rest';p.rest=0;p.restT=(c.quick?6:13)*SW.st.gs*(1-.22*up('cab'));scene(p);how('');$('#hcT').innerHTML='';$('#hcI').innerHTML=`<b>${N.rest}</b>`;SW.confetti(14);say(N.rest,'h');const s=S;setTimeout(()=>{if(a.dead||!alive(s))return;closeCare();tip(`${p.n} is resting now. Who is next?`)},1100)}
/* khám lại → về nhà → thu tiền */
async function recheck(p,a){const s=S;how(HC.HOW.find);$('#hcI').innerHTML=`<b>${N.again}</b>`;$('#hcT').innerHTML='';dots(p);const v0=p.v;p.v='body';p.o.face='happy';scene(p,'chest');say(N.again,'h');await HC.act(a,'steth','find',{at:'chest',n:1});p.v=v0;if(a.dead||!alive(s))return;how('');
 const c=CASE[p.k];let pay=c.c+Math.round(10*(p.wait/p.pat)*(1+.5*up('tv')))-Math.round(p.miss*3);if(p.urg)pay=Math.round(pay*(up('amb')?2:1.5));pay=Math.max(8,pay);
 $('#hcI').innerHTML=`<b>${N.bye}</b>`;$('#hcT').innerHTML=`<button class="hp-btn y big" id="hcP">${cn} Take ${pay} coins</button>`;say(N.bye,'h');a.t={kind:'pay'};
 $('#hcP').onclick=()=>{SW.sfx('cash');const e=10+(p.miss<1?5:0)+(p.urg?5:0);S.coins+=pay;S.exp+=e;S.cured++;const i=p.bay;SW.fly(cn,$('#hcP'),$('#hM'),600);S.bays[i].p=null;S.bays[i].dirty=S.C.dirt?1:0;SW.good();closeCare();drawBay(i);drawMe();hud();say(N.thanks,'hb'[p.id%2]);tip(S.bays[i].dirty&&!up('robot')?'Tap the dirty bed to clean it.':'Good job! Who is next?')}}
/* ================= HẾT NGÀY ================= */
function finish(){const s=S,{lv,di,d}=s,k=di+'-'+d;clearInterval(s.tm);const r=s.cured/s.N,st=s.cured===0||r<.5?0:s.lost===0&&s.miss<=s.N*.8?3:s.lost<=1||r>=.8?2:1;const r0=rank(),o0=DEPT.map((_,i)=>dOpen(i));
 if(st===3)s.coins+=20;V.coins+=s.coins;V.exp+=s.exp;V.cured+=s.cured;if(st>(V.st[k]||0))V.st[k]=st;save();const nw=DEPT.findIndex((_,i)=>!o0[i]&&dOpen(i)),up1=rank()>r0;const L=[...s.learnt];
 if(st){SW.sfx('win');SW.confetti(70)}else SW.sfx('lose');say(st?N.win:N.lose,'h').then(()=>{if(nw>=0)say(N.open,'b');else if(up1)say(N.up,'b')});
 const b=SW.modal(`<div class="win" style="text-align:center"><svg viewBox="-90 -185 180 192" style="width:8.5em">${meFig(s.Q.role,0,0,172,{face:st?'laugh':'sad',noshadow:1,l:st?'up':'down',r:st?'wave':'down'})}</svg><div class="bigstars">${'★'.repeat(st)}<span>${'★'.repeat(3-st)}</span></div><h3>${st?`Day ${d+1} is finished!`:'Too many patients went home!'}</h3>
  <p class="hp-sum"><span>🙂 ${s.cured} / ${s.N} patients</span><span>${cn} +${s.coins} coins</span><span>⭐ +${s.exp} EXP</span></p>${up1?`<p class="hp-up">🎉 Your hospital is now LEVEL ${rank()}!</p>`:''}${nw>=0?`<p class="hp-up">🔓 New room: ${DEPT[nw].n}</p>`:''}
  ${L.length?`<div class="hp-wl">${L.map(x=>`<button data-w="${x}">${ic(x)}<b>${esc(TOOL[x][0])}</b><small>${esc(TOOL[x][2])}</small></button>`).join('')}</div>`:''}
  <div class="hp-row"><button class="hp-btn" data-a="again">↺ Play again</button><button class="hp-btn y" data-a="shop">🛒 Shop</button>${st&&d<4?`<button class="hp-btn go" data-a="next">Day ${d+2} ▶</button>`:''}<button class="hp-btn" data-a="map">🏥 Hospital</button></div></div>`,'wide');
 b.onclick=e=>{const w=e.target.closest('[data-w]'),a=e.target.closest('[data-a]');if(w)say(TOOL[w.dataset.w][0]);else if(a){SW.close();const x=a.dataset.a;if(x==='again')SW.play('doctor',lv);else if(x==='next')SW.play('doctor',lv+1);else{SW.intro('doctor');if(x==='shop')shop()}}};
 stop()}
/* ================= BỆNH VIỆN (chọn khoa, ngày) ================= */
function mapSvg(){const pt=PORT(),W=pt?600:1200,rw=274,rh=pt?214:232,N1=pt?2:4,FL=8/N1,H=FL*(rh+6)+(pt?238:244);const sx=i=>(pt?22:40)+(i%N1)*(rw+8),sy=i=>168+(FL-1-Math.floor(i/N1))*(rh+6),bot=168+FL*(rh+6);/* khoa 1 ở tầng trệt, khoa sau ở tầng trên; điện thoại dựng đứng: 2 phòng mỗi tầng */
 let s=`<rect width="${W}" height="${H}" fill="#aee3ff"/>`+(pt?'':GA.A.cloud(110,60,.75)+GA.A.cloud(1090,74,.8))+`<rect y="${bot+20}" width="${W}" height="56" fill="#6b7280"/><path d="M0 ${bot+50} H${W}" stroke="#fff" stroke-width="5" stroke-dasharray="40 28"/>`+R(-6,bot-4,W+12,26,'#e4dccb',0,3.6);
 const cx=W/2,sw=pt?440:600,tt=title();s+=R(pt?8:22,150,W-(pt?16:44),bot-150,'#fdfdfb',8,5)+R(3,138,W-6,24,'#c8161d',6,5)+P(`M${cx-sw*.4} 118 V140 M${cx+sw*.4} 118 V140`,'none',8)+R(cx-sw/2,40,sw,78,'#c8161d',14,5)+T(cx,96,tt,Math.min(50,sw*1.5/tt.length),'#fff')+[-1,1].map(k=>C(cx+k*(sw/2+(pt?38:50)),82,34,'#fff',5)+HA.cross(cx+k*(sw/2+(pt?38:50)),82,21)).join('');
 DEPT.forEach((q,i)=>{const x=sx(i),y=sy(i),op=dOpen(i),st=[0,1,2,3,4].reduce((a,d)=>a+(V.st[i+'-'+d]||0),0),k=HA.bayKind(q.id);
  s+=`<g data-d="${i}" class="hp-p"><clipPath id="rm${i}"><rect x="${x}" y="${y}" width="${rw}" height="${rh}" rx="6"/></clipPath><g clip-path="url(#rm${i})"><g transform="translate(${x} ${y+34}) scale(${pt?.33:.36}) translate(-455 -44)">${HA.wards(q.id,{})}${HA.bay(k,620,570,.86,{c:BC[i%5],p:op?PF[i]:null,ex:'',on:1})}${op?meFig(q.role,836,588,205,{l:'wave'}):''}${HA.bay(k,1050,570,.86,{c:BC[(i+2)%5]})}</g>${op?'':`<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="#241d3a" opacity=".55"/>`}<rect x="${x}" y="${y}" width="${rw}" height="36" fill="${q.c}"/></g>${R(x,y,rw,rh,'none',6,4.4)}${P(`M${x} ${y+36} H${x+rw}`,'none',3.4)}${T(x+12,y+26,`${i+1}. ${q.n}`,q.n.length>14?18:21,'#fff','start')}${op?T(x+rw-10,y+26,`★${st}/15`,18,'#ffe58a','end'):G(x+rw/2,y+104,.8,I.lock)+HA.pill(x+rw/2-66,y+142,132,34,'#fff',q.need+' EXP',20)}</g>`});
 s+=G(96,bot+42,.82,I.amb(1.1))+GA.fig(HA.PP('mia','laugh'),W-150,bot+68,84,{l:'wave'})+GA.fig(HA.PP('ben','happy'),W-80,bot+70,74);
 return`<svg class="m" viewBox="0 0 ${W} ${H}">${s}</svg>`}
const PF=['mia','tom','lily','ben','leo','gran','mia','tom'].map(k=>HA.PP(k,'ok')).map(o=>Object.assign(o,{build:undefined}));
function intro(){load();stop();SW.endCur();SW.stop();SW.close();SW.css('hp-css',css);if(window.SW_BGM){SW_BGM.GAME.doctor=DEPT.flatMap((q,i)=>[0,1,2,3,4].map(d=>i===7?'action':d>2?'mart':i%2?'resto':'calm'));SW_BGM.play('calm')}
 $('#world').hidden=true;const g=$('#game');g.hidden=false;document.body.dataset.scr='game';const[li,ld]=V.last.split('-').map(Number);const nx=nextLv();
 g.innerHTML=`<div class="hp-map"><div class="hp-bar"><span class="hp-pill g">🏥 LEVEL <b>${rank()}</b></span><span class="hp-exp"><i style="width:${V.exp%100}%"></i><b>${V.exp%100} / 100 EXP</b></span><span class="hp-pill y">${cn}<b>${V.coins}</b></span><span class="hp-pill">🙂 ${V.cured}</span></div>${mapSvg()}</div>
 <div class="hp-foot"><button class="hp-btn go big" id="iN">▶ ${DEPT[nx[0]].n} · Day ${nx[1]+1}</button><button class="hp-btn y" id="iS">🛒 Hospital shop</button><button class="hp-btn" id="iW">📖 Word book</button><span class="hp-seg" id="iG">${[[1.4,'🐢 Easy'],[1,'Normal'],[.75,'🐇 Fast']].map(([v,t])=>`<button data-g="${v}" class="${SW.st.gs==v?'on':''}">${t}</button>`).join('')}</span></div>
 <div class="hp-foot"><button class="pb sm" id="iB">← Back to town</button><button class="pb sm" id="iO">${V.open?'🔓 All rooms are open':'🔑 Teacher: open all rooms'}</button><button class="pb sm" id="iR">↺ Start again</button><span class="note">Tap a room to choose a day. Help patients to get EXP and coins.</span></div>`;
 $('#iB').onclick=()=>location.hash='';$('#iN').onclick=()=>SW.play('doctor',nx[0]*5+nx[1]);$('#iS').onclick=shop;$('#iW').onclick=()=>book();
 $('#iG').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;SW.st.gs=+b.dataset.g;const s0=LS.get(KP+'set',{});s0.gs=SW.st.gs;LS.set(KP+'set',s0);$$('#iG button').forEach(x=>x.classList.toggle('on',x===b))};
 $('.hp-map').onclick=e=>{const d=e.target.closest('[data-d]');if(!d)return;SW.sfx('tap');const i=+d.dataset.d;if(!dOpen(i)){SW.sfx('no');SW.toast(`🔒 You need <b>${DEPT[i].need} EXP</b> to open this room. You have ${V.exp}.`,2400);return}days(i)};
 $('#iO').onclick=()=>{const b=SW.modal(`<div class="mh"><h3>🔑 Open all rooms</h3><button class="pb sm" data-close>✕</button></div><p>For teachers: type the teacher password to open (or lock) all 40 levels.</p><input id="gP" type="password" inputmode="numeric" class="hp-in"> <button class="hp-btn go" id="gO">OK</button>`);const f=()=>{if(SW.hsh('pc'+$('#gP',b).value.trim())===GPW){V.open=V.open?0:1;save();SW.close();intro()}else{SW.sfx('no');SW.toast('Wrong password')}};$('#gO',b).onclick=f;$('#gP',b).onkeydown=e=>{if(e.key==='Enter')f()}};
 $('#iR').onclick=()=>{const b=SW.modal(`<div class="mh"><h3>↺ Start again?</h3></div><p>All your coins, EXP, stars and hospital things will be deleted.</p><div class="hp-row"><button class="hp-btn" data-close>Keep playing</button><button class="hp-btn y" id="rY">Delete and start again</button></div>`);$('#rY',b).onclick=()=>{V=DEF();save();SW.close();intro()}}}
/* level nên chơi tiếp: ngày chưa có sao đầu tiên trong khoa cao nhất đang mở, không thì khoa thấp */
const nextLv=()=>{for(let i=DEPT.length-1;i>=0;i--)if(dOpen(i)&&!V.open)for(let d=0;d<5;d++)if(!(V.st[i+'-'+d]>0)&&lOpen(i,d))return[i,d];const a=V.last.split('-').map(Number);return a};
function days(i){const q=DEPT[i];const b=SW.modal(`<div class="mh"><h3>${i+1}. ${q.n}</h3><button class="pb sm" data-close>✕</button></div><p style="margin:.2em 0 .6em">${q.d}.</p><div class="hp-days">${DAY.map((m,d)=>{const ok=lOpen(i,d),s=V.st[i+'-'+d]||0;return`<button data-l="${i*5+d}" class="${ok?'':'lk'}"><b>${ok?'':'🔒 '}DAY ${d+1}</b><em>${DAYN[d]}</em><small>${m.n+(i===7?1:0)} patients${m.urg||i===7?' · 🚑':''}${d>=3?' · 👂 listen only':''}</small><span>${'★'.repeat(s)}${'☆'.repeat(3-s)}</span></button>`}).join('')}</div>`,'wide');
 $('.hp-days',b).onclick=e=>{const x=e.target.closest('[data-l]');if(!x)return;const l=+x.dataset.l;if(!lOpen(i,l%5)){SW.sfx('no');SW.toast('🔒 Finish Day '+(l%5)+' first!');return}SW.close();SW.sfx('coin');SW.play('doctor',l)}}
/* ================= CỬA HÀNG + SỔ TỪ ================= */
const SI={bed:'bed',chair:'chair',ac:'ac',fish:'fish',tv:'tv',cab:'cab',robot:'robot',amb:'amb'};
function shop(){const b=SW.modal(`<div class="mh"><h3>🛒 HOSPITAL SHOP</h3><span class="hp-pill y">${cn}<b>${V.coins}</b></span><button class="pb sm" data-close>✕</button></div><div class="hp-shop">${SHOP.map(([k,n,d,pr])=>{const l=up(k),mx=l>=pr.length,p=pr[l];return`<div class="hp-it ${mx?'mx':''}">${ic(SI[k])}<b>${n}</b><small>${d}</small><span class="hp-lvl">${pr.map((_,i)=>i<l?'●':'○').join(' ')}</span>${mx?'<b class="ok">✔ Finished</b>':`<button class="hp-btn ${V.coins>=p?'go':''}" data-b="${k}" ${V.coins<p?'style="opacity:.55"':''}>${cn} ${p}</button>`}</div>`}).join('')}</div>`,'wide');
 b.onclick=async e=>{const x=e.target.closest('[data-b]');if(!x)return;const it=SHOP.find(z=>z[0]===x.dataset.b),p=it[3][up(it[0])];if(V.coins<p){SW.sfx('no');say(N.money,'b');SW.toast(`You need ${p-V.coins} more coins. Help more patients!`,2000);return}
  V.coins-=p;V.up[it[0]]=up(it[0])+1;save();SW.sfx('cash');SW.confetti(30);shop();say(D.buy(it[1]),'b').then(ok=>ok!==false&&say(N.great,'h'));if(!S&&$('.hp-map'))refresh()}}
function refresh(){const m=$('.hp-map .hp-pill.y b');if(m)m.textContent=V.coins}
/* sổ từ: nghe được hết, nghĩa ẩn tới khi bấm (GV bấm Show all) */
function book(cb){const b=SW.modal(`<div class="mh"><h3>📖 Word book</h3><button class="pb sm" id="wA">👁 Show all meanings</button><button class="pb sm" id="wR">📻 Radio</button><button class="pb sm" data-close>✕</button></div><h4 style="margin:.3em 0">Things in the hospital</h4><div class="hp-wl bk">${Object.entries(TOOL).map(([k,w])=>`<button data-w="${esc(w[0])}">${ic(k)}<b>${esc(w[0])}</b><small>${w[1]}</small><i>${esc(w[2])}</i></button>`).join('')}</div><h4 style="margin:.6em 0 .3em">What’s the matter?</h4><div class="hp-wl bk dx">${Object.values(DX).map(w=>`<button data-w="${esc(w[0])}"><b>${esc(w[0])}</b><small>${w[1]}</small><i>${esc(w[2])}</i></button>`).join('')}</div>`,'wide');let rd=0;
 b.onclick=e=>{const w=e.target.closest('[data-w]');if(w){rd=0;w.classList.add('sh');say(w.dataset.w)}else if(e.target.id==='wA')b.querySelectorAll('[data-w]').forEach(x=>x.classList.toggle('sh',!b.all)),b.all=!b.all;else if(e.target.id==='wR')(async()=>{const my=rd=Date.now();for(const x of b.querySelectorAll('[data-w]')){if(rd!==my||!$('#ov').classList.contains('on')||!x.isConnected)return;x.classList.add('pl');x.scrollIntoView({block:'nearest'});const ok=await say(x.dataset.w);x.classList.remove('pl');if(ok===false)return;await new Promise(r=>setTimeout(r,350))}})()};
 if(cb){const o=new MutationObserver(()=>{if(!$('#ov').classList.contains('on')){o.disconnect();SW.stop();cb()}});o.observe($('#ov'),{attributes:true})}}
/* ================= GIAO DIỆN ================= */
const css=`
.stage.doctor{background:#eef4f7;display:block;min-height:0;padding-bottom:3.4em}
.hp-bar{display:flex;gap:.5em;align-items:center;flex-wrap:wrap;padding:.5em .7em;background:#fff;border-bottom:4px solid var(--ink)}
.hp-pill{display:inline-flex;align-items:center;gap:.35em;background:#fff;border:3px solid var(--ink);border-radius:999px;padding:.1em .8em;font-size:1.02rem;font-weight:800}.hp-pill.g{background:#d9f7e3}.hp-pill.y{background:#fff1bd}.hp-cn{width:1.45em;height:1.45em;vertical-align:-.3em}
.hp-hall{position:relative;overflow:hidden}.hp-hall svg#hS{width:100%;display:block;touch-action:manipulation;user-select:none;-webkit-user-select:none}.hp-hall:not(.pt) svg#hS{max-height:calc(100vh - 13.5em);min-height:300px;background:#dfe5ea}
.hp-p{cursor:pointer}.hp-p:hover{filter:brightness(1.05)}.hp-p.in{animation:hpin .7s ease-out}@keyframes hpin{from{transform:translateX(-160px)}}.hp-p .hp-b{animation:hpb 1.5s infinite ease-in-out}@keyframes hpb{50%{transform:translateY(-5px)}}
.hp-p.late{animation:hplate .5s infinite}@keyframes hplate{50%{transform:translateX(3px)}}
.hp-me{transition:transform .45s ease-in-out}.hp-bb{animation:hpbb .7s forwards}@keyframes hpbb{to{transform:translateY(-70px);opacity:0}}
.hp-red{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 70px 22px #ff2d2d;animation:hpred .55s 4 alternate}@keyframes hpred{from{opacity:.1}}
.hp-tip{padding:.45em .9em;font-size:1.12rem;font-weight:800;background:#fff;border-top:4px solid var(--ink);min-height:1.5em}.hp-tip.bad{background:#ffe0dc}
.hp-care{position:fixed;inset:0;z-index:150;background:#e9f3f7;display:flex;flex-direction:column;padding:.55em;gap:.5em;overflow:auto}.hp-care[hidden]{display:none}
.hc-top{display:flex;gap:.7em;align-items:center;flex-wrap:wrap}.hc-who{display:flex;align-items:center;gap:.4em}.hc-f{width:3.6em;height:3.6em;background:#fff;border:3px solid var(--ink);border-radius:50%}.hc-say{display:flex;flex-direction:column}.hc-say b{font-size:.92rem}.hc-say button{font:inherit;text-align:left;font-size:1.02rem;background:#fff;border:3px solid var(--ink);border-radius:14px;padding:.12em .6em;cursor:pointer;color:inherit}
.hc-q{display:flex;gap:.35em;margin-left:auto}.hc-m{width:2.7em;text-align:center}.hc-m svg{width:2.4em;height:2.4em;background:#fff;border:3px solid var(--ink);border-radius:50%;display:block;margin:auto}.hc-m i{display:block;height:9px;border:2px solid var(--ink);border-radius:9px;background:#fff;overflow:hidden;margin-top:2px}.hc-m u{display:block;height:100%}.hc-m.rd svg{background:#8ff0b3}.hc-m.late{animation:hplate .4s infinite}
.hc-main{display:grid;grid-template-columns:minmax(0,1fr) minmax(15em,25em);gap:.7em;flex:1;min-height:0}
.hc-view{position:relative;display:flex;align-items:center;justify-content:center;min-height:0}#hcV{width:100%;max-height:100%;background:#dff1f6;border:4px solid var(--ink);border-radius:20px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;display:block;aspect-ratio:8/5}
@media(min-width:761px) and (orientation:landscape){.hc-view{container-type:size}#hcV{width:min(100%,160cqh);max-height:none}}
.hc-how{position:absolute;left:50%;bottom:.7em;transform:translate(-50%,20px);opacity:0;background:#1f1a17;color:#fff;border-radius:999px;padding:.2em 1em;font-size:1.05rem;pointer-events:none;transition:.25s;white-space:nowrap;max-width:96%}.hc-how.on{opacity:.93;transform:translate(-50%,0)}
.hc-word{display:none;align-items:center;gap:.7em;background:#fffbe6;border:4px solid var(--ink);border-radius:18px;padding:.45em .8em;box-shadow:0 4px 0 var(--ink)}.hc-word.on{display:flex;animation:hcw .35s}@keyframes hcw{from{transform:scale(.7);opacity:0}}.hc-word .hp-ic{width:5em;height:5em;flex:none}.hc-word b{display:block;font-size:1.6rem;line-height:1.1}.hc-word small{color:#6a5a4a;font-size:1.05rem}.hc-word i{display:block;font-style:normal;color:#b3261e;font-size:1.2rem}
.hp-ic{width:3.2em;height:3.2em}.hc-side{display:flex;flex-direction:column;gap:.5em;min-height:0}
.hc-ins{background:#fff;border:4px solid var(--ink);border-radius:18px;padding:.4em .7em;font-size:1.22rem;display:flex;gap:.5em;align-items:center;min-height:3em}.hc-sp{font-size:1.3rem;border:3px solid var(--ink);background:#ffe58a;border-radius:12px;cursor:pointer;padding:.05em .35em}
.hc-tray{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45em;align-content:start}.hc-t{font:inherit;color:inherit;background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:0 4px 0 var(--ink);cursor:pointer;padding:.25em;display:flex;flex-direction:column;align-items:center;min-height:7em;justify-content:center;transition:.15s}.hc-t b{font-size:1rem;line-height:1.1;text-align:center}.hc-t:active{transform:translateY(3px)}.hc-t svg{width:4.6em;height:4.2em}
.hc-t.bad,.hc-o.bad{background:#ffc2bc;opacity:.6}.hc-t.ok,.hc-o.ok{background:#baf2c4}.hc-t.off{opacity:.25}.hc-t.sel{background:#fff1bd;transform:translateY(-3px)}.hc-tray [data-ok]{grid-column:1/-1}
.hc-o{font:inherit;color:inherit;font-size:1.12rem;background:#fff;border:3px solid var(--ink);border-radius:16px;box-shadow:0 4px 0 var(--ink);cursor:pointer;padding:.5em;min-height:4em}.hc-o s{text-decoration:none;display:inline-block;background:#ffd23f;border-radius:8px;padding:0 .4em;margin-right:.35em}
.hc-dots{display:flex;gap:.3em;margin-top:auto}.hc-dots i{flex:1;text-align:center;font-style:normal;background:#fff;border:3px solid var(--ink);border-radius:10px;font-size:.92rem}.hc-dots .ok{background:#8fe6a6}.hc-dots .on{background:#ffd23f}
.hp-btn{font:inherit;font-weight:900;color:inherit;background:#fff;border:4px solid var(--ink);border-radius:16px;box-shadow:0 4px 0 var(--ink);padding:.3em .9em;cursor:pointer}.hp-btn.go{background:#7be0a0}.hp-btn.y{background:#ffd23f}.hp-btn.big{font-size:1.25rem}.hp-btn:active{transform:translateY(3px);box-shadow:none}#hcP{grid-column:1/-1;font-size:1.5rem;padding:.6em}
.hp-row{display:flex;gap:.5em;justify-content:center;flex-wrap:wrap;margin-top:.6em}.hp-sum{display:flex;gap:.6em;justify-content:center;flex-wrap:wrap;font-size:1.1rem;margin:.2em}.hp-up{background:#fff1bd;border:3px solid var(--ink);border-radius:14px;padding:.2em .6em;font-size:1.12rem;margin:.3em auto;width:fit-content}
.hp-wl{display:flex;flex-wrap:wrap;gap:.4em;justify-content:center}.hp-wl button{font:inherit;color:inherit;background:#fff;border:3px solid var(--ink);border-radius:14px;cursor:pointer;padding:.2em .5em;display:flex;flex-direction:column;align-items:center;min-width:6.4em}.hp-wl small{color:#6a5a4a}.hp-wl .hp-ic{width:2.6em;height:2.6em}.hp-wl i{font-style:normal;color:#b3261e;filter:blur(6px)}.hp-wl .sh i{filter:none}.hp-wl .pl{background:#fff1bd}
.hp-map{border:5px solid var(--ink);border-radius:26px;overflow:hidden;background:#aee3ff}.hp-map svg.m{width:100%;display:block}.hp-foot{display:flex;gap:.6em;align-items:center;flex-wrap:wrap;margin-top:.7em}
.hp-exp{position:relative;flex:1;min-width:9em;max-width:20em;height:1.7em;background:#fff;border:3px solid var(--ink);border-radius:999px;overflow:hidden}.hp-exp i{position:absolute;inset:0 auto 0 0;background:#b98cff}.hp-exp b{position:absolute;inset:0;text-align:center;font-size:.9rem;line-height:1.75em}
.hp-seg{display:inline-flex;border:3px solid var(--ink);border-radius:14px;overflow:hidden}.hp-seg button{font:inherit;color:inherit;border:0;background:#fff;padding:.3em .7em;cursor:pointer}.hp-seg .on{background:#ffd23f}
.hp-days{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5em,1fr));gap:.5em}.hp-days button{font:inherit;color:inherit;background:#fff;border:4px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);cursor:pointer;padding:.5em;display:flex;flex-direction:column;align-items:center;gap:.1em}.hp-days b{font-size:1.25rem}.hp-days em{font-style:normal;color:#b3261e}.hp-days span{font-size:1.4rem;color:#ffb400}.hp-days .lk{opacity:.5}
.hp-shop{display:grid;grid-template-columns:repeat(auto-fit,minmax(11em,1fr));gap:.55em}.hp-it{background:#fff;border:3px solid var(--ink);border-radius:18px;padding:.45em;display:flex;flex-direction:column;align-items:center;text-align:center;gap:.1em}.hp-it .hp-ic{width:4.6em;height:4.4em}.hp-it small{min-height:2.4em}.hp-it .hp-lvl{color:#2fa866}.hp-it.mx{background:#e6fbec}.hp-it .ok{color:#2a8f57}
.hp-in{font:inherit;font-size:1.3rem;border:4px solid var(--ink);border-radius:14px;padding:.2em .6em}
@media(max-width:760px),(max-height:520px){body.hp-day>header{display:none!important}.hp-hall svg .hp-b{animation:none}}
body.hp-on .pu-dock,body.hp-on #pu-dock{display:none!important}
@media(max-width:760px),(orientation:portrait){.hc-main{display:flex;flex-direction:column;flex:none}.hc-tray{grid-template-columns:repeat(3,minmax(0,1fr))}.hc-tray.q{grid-template-columns:repeat(2,minmax(0,1fr))}.hc-view{flex-direction:column}.hc-how{position:static;transform:none!important;margin-top:.35em;font-size:1rem;white-space:normal}.hc-word .hp-ic{width:3.6em;height:3.6em}.hc-dots{margin-top:.2em}.hc-t{min-height:4.6em}.hc-t svg{width:3.4em;height:3em}.hc-t b{font-size:.9rem}}
@media(max-height:520px) and (orientation:landscape){.hp-care{padding:.3em;gap:.25em;font-size:.82rem}.hc-main{grid-template-columns:minmax(0,1fr) minmax(12em,17em)}.hc-tray{grid-template-columns:repeat(3,minmax(0,1fr));gap:.25em}.hc-tray.q{grid-template-columns:repeat(2,minmax(0,1fr))}.hc-t{min-height:3.6em;padding:.1em}.hc-t svg{width:2.3em;height:2em}.hc-t b{font-size:.7rem}.hc-word{padding:.2em .5em}.hc-word .hp-ic{width:3em;height:3em}.hc-word b{font-size:1.1rem}.hc-word small,.hc-word i{font-size:.9rem}.hc-ins{font-size:.95rem;min-height:2em;padding:.15em .5em}.hc-f{width:2.4em;height:2.4em}.hc-o{min-height:2.6em;font-size:.92rem;padding:.25em}.hp-hall:not(.pt) svg#hS{max-height:calc(100vh - 8.2em);min-height:0}.hp-bar{padding:.15em .5em}.hp-tip{font-size:.95rem;padding:.1em .8em}}
`;
/* ================= ĐĂNG KÝ ================= */
SW.css('hp-css',css);
const LV=DEPT.flatMap(q=>DAY.map((m,d)=>({t:q.n+' · Day '+(d+1),d:DAYN[d]})));
const I0=SW.intro;SW.intro=function(id){if(id==='doctor')intro();else return I0.apply(this,arguments)};
document.addEventListener('pu:ready',()=>{if(location.hash==='#doctor'&&!S&&!$('#game').hidden)intro()});document.addEventListener('sw:hero',()=>{if(location.hash==='#doctor'&&!S)intro()});
if(/hptest/.test(location.search))window.__hp={get S(){return S},get V(){return V},get api(){return api},save,patient,care,finish,intro};
SW.GAMES.doctor={title:'My Hospital',en:'MY HOSPITAL',host:'bunny',story:'',levels:LV,start(el,lv){stop();start(el,lv)},stop};
})();
