/* 🗺️ PHIÊU LƯU KHÁM PHÁ – đi qua các trạm thử thách, cuối đường là kho báu (L3 có quái vật canh) */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
const LN=SW_LINES;
const PLACES=[['1f332','Rừng thì thầm','#7cc95a'],['1f344','Làng nấm','#f7b2a8'],['1f309','Cầu cầu vồng','#8fd3ff'],['1f573','Hang tối','#8b8fa3'],['1f3d5','Trại nghỉ chân','#c3e88d'],['1f30b','Núi lửa','#ff9f6e'],['26f0','Đỉnh tuyết','#dfefff'],['1f3f0','Lâu đài','#c8b6ff'],['1f525','Đường lửa','#ffcf70']];
const css=`
.stage.adventure{background:#9bd667;background-image:radial-gradient(#a8de76 18%,transparent 19%),radial-gradient(#8ccc5a 14%,transparent 15%);background-size:90px 90px,60px 60px;background-position:0 0,30px 40px}
.av-trail{position:relative;height:calc(100vh - 200px);min-height:26em}.av-deco{position:absolute;width:2.6em;transform:translate(-50%,-50%);opacity:.95;pointer-events:none}
.av-trail svg{position:absolute;inset:0;width:100%;height:100%}
.av-node{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;background:none;border:0;padding:0;z-index:3}
.av-node .ring{width:5.4em;height:5.4em;border-radius:50%;border:4px solid var(--ink);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 0 rgba(0,0,0,.3)}
.av-node .ring img{width:3.6em}
.av-node b{background:#fff;border:3px solid var(--ink);border-radius:16px;padding:.05em .4em;margin-top:.3em;font-size:.85rem;white-space:nowrap}
.av-node.lock{filter:grayscale(.8) brightness(.9)}.av-node.done .ring{border-color:#2b9a3a}.av-node.done b:after{content:' ✔';color:#2b9a3a}
.av-node.cur .ring{animation:bob 1s infinite;border-color:#e63946}
.av-hero{position:absolute;width:4.2em;transform:translate(-50%,-115%);z-index:5;transition:left .9s ease-in-out,top .9s ease-in-out;pointer-events:none}
.av-goal{position:absolute;transform:translate(-50%,-50%);z-index:3;text-align:center}.av-goal img{width:5em}
.av-start{position:absolute;bottom:1em;left:1em;font-family:'Baloo 2',sans-serif;font-weight:800;font-size:.8rem;background:#5d8f43;color:#fff;border:3px solid var(--ink);padding:.5em;border-radius:16px;box-shadow:0 3px 0 var(--ink)}
.av-go{position:absolute;right:1em;bottom:1em;z-index:6;font-size:1.2rem}
.hearts{letter-spacing:.1em}
/* thẻ thử thách */
.qc{text-align:center}
.qc .qh{display:flex;align-items:center;gap:.6em;justify-content:center}.qc .qh img{width:3em}
.qc .dots{display:flex;gap:.3em;justify-content:center;margin:.3em 0}.qc .dots i{width:1em;height:1em;border:2px solid var(--ink);border-radius:3px;background:#fff}.qc .dots i.ok{background:#43b047}.qc .dots i.no{background:#e63946}.qc .dots i.cur{background:var(--gold)}
.qc .qbig img.px{width:7.5em}.qc .qbig .pxg{width:9em}
.qc .qtxt{font-size:1.5rem;margin:.3em 0}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:.6em;margin-top:.6em}
.opt{background:#fff;border:4px solid var(--ink);border-radius:16px;box-shadow:0 3px 0 var(--ink);padding:.5em;font-size:1.3rem;font-weight:900;display:flex;align-items:center;justify-content:center;gap:.3em;min-height:2.6em}
.opt img.px{width:4.2em}.opt .pxg{width:5em}.opt.ok{background:#b8f0a8}.opt.no{background:#ffb3b3}
.letters{display:flex;gap:.3em;justify-content:center;flex-wrap:wrap;margin:.5em 0}
.lb{width:2.2em;height:2.4em;border:3px solid var(--ink);border-radius:16px;background:#fff;font-size:1.5rem;font-weight:900;display:flex;align-items:center;justify-content:center;text-transform:none}
.lb.blank{background:#fff1c2;border-style:dashed}.lb.cur{outline:3px solid #e63946}
.qc input.typ{font:inherit;font-size:1.6rem;text-align:center;border:4px solid var(--ink);border-radius:16px;padding:.3em;width:min(14em,90%)}
.qtimer{margin:.4em auto 0;max-width:20em}
.boss img.mon{width:7em;animation:bob .8s infinite}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;S.tm&&S.tm.stop();S=null}
const CFG=[{st:5,q:3,types:['p2w','w2p','tf'],sec:0},{st:7,q:3,types:['w2p','miss','scr','p2w'],sec:20},{st:8,q:3,types:['miss','scr','type','w2p'],sec:15,boss:1}];
const simple=w=>/^[a-z]+$/i.test(w.w)&&w.w.length<=9;
function hud(){if(!S)return;$('#hud').innerHTML=`<span class="chip hearts">${'❤️'.repeat(S.hp)}${'🖤'.repeat(3-S.hp)}</span><span class="chip coins"><img class="px" data-px="1fa99"> ${S.coins}</span><span class="chip">🚩 ${S.pos}/${S.C.st}</span>`}
function layout(n){const pts=[];for(let i=0;i<n;i++){const t=i/(n-1);const x=9+t*72;const y=50+Math.sin(t*Math.PI*2.2)*30;pts.push([x,y])}return pts}
function deco(P){let h='';const D=['1f332','1f333','1f33b','1f338','1f344','1f332'];let n=0,t=0;while(n<26&&t<500){t++;const x=3+Math.random()*94,y=5+Math.random()*90;if(P.some(p=>Math.abs(p[0]-x)<8&&Math.abs(p[1]-y)<16))continue;if(x>86&&y>25&&y<55)continue;h+=`<img class="px av-deco" data-px="${D[n%D.length]}" style="left:${x}%;top:${y}%">`;n++}return h}
function begin(el,lv){const W=SW.words();if(W.length<4){SW.toast('Cần ít nhất 4 từ vựng, chị chọn thêm unit nhé');return}
  S={lv,C:CFG[lv],W,hp:3,coins:0,pos:0,ok:0,bad:0,bag:[]};const n=S.C.st;S.pts=layout(n);S.places=Array.from({length:n},(_,i)=>PLACES[i%PLACES.length]);
  const P=S.pts;el.innerHTML=`<div class="av-trail" id="trail"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="4,92 ${P.map(p=>p.join(',')).join(' ')} 93,40" fill="none" stroke="#e8c78c" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="stroke-width:44px"/><polyline points="4,92 ${P.map(p=>p.join(',')).join(' ')} 93,40" fill="none" stroke="#c99a5b" stroke-dasharray="2 18" stroke-linecap="round" vector-effect="non-scaling-stroke" style="stroke-width:7px"/></svg>
   ${P.map((p,i)=>`<button class="av-node" data-node="${i}" style="left:${p[0]}%;top:${p[1]}%"><span class="ring" style="background:${S.places[i][2]}">${SW.pic(S.places[i][0])}</span><b>${i+1}. ${S.places[i][1]}</b></button>`).join('')}
   <div class="av-goal" style="left:93%;top:40%">${S.C.boss?`<img class="pxi" src="${PX.cast('monster','angry')}" style="width:5em"><br>`:''}${SW.pic('1f4b0')}<br><b class="chip">Kho báu</b></div>
   ${deco(P)}<div class="av-start">START</div><img class="pxi av-hero" id="avHero" src="${PX.cast(SW.st.hero,'happy',{bag:'#b5651d'})}">
   <button class="pb go av-go" id="avGo">▶ Vào trạm 1</button></div>`;
  el.addEventListener('click',click);moveHero(-1);vNodes();hud();SW.line('a_go','g')}
function moveHero(i){const h=$('#avHero');if(!h)return;const p=i<0?[6,88]:i>=S.C.st?[93,40]:S.pts[i];h.style.left=p[0]+'%';h.style.top=p[1]+'%'}
function vNodes(){$$('.av-node').forEach((n,i)=>{n.classList.toggle('done',i<S.pos);n.classList.toggle('cur',i===S.pos);n.classList.toggle('lock',i>S.pos)});const g=$('#avGo');if(g)g.textContent=S.pos<S.C.st?`▶ Vào trạm ${S.pos+1}`:(S.C.boss?'⚔️ Đấu quái vật':'💎 Mở kho báu')}
function click(e){if(!S)return;const n=e.target.closest('[data-node]');if(e.target.id==='avGo'||(n&&+n.dataset.node===S.pos)){SW.sfx('coin');if(S.pos<S.C.st){moveHero(S.pos);setTimeout(()=>S&&station(),700)}else if(S.C.boss)boss();else treasure();return}
  if(n&&+n.dataset.node>S.pos){SW.toast('🔒 Qua trạm '+(S.pos+1)+' trước đã nhé!')}}
/* chọn từ: lần lượt hết túi rồi mới lặp */
function nextWord(f){if(!S.bag.length)S.bag=shuffle(S.W);let i=S.bag.findIndex(f||(()=>true));if(i<0){const all=shuffle(S.W).filter(f||(()=>true));return all[0]||S.bag.pop()}return S.bag.splice(i,1)[0]}
function makeQ(type){let w;if(['miss','scr','type'].includes(type)){w=nextWord(simple);if(!simple(w))type='p2w'}else w=nextWord();
  const others=shuffle(S.W.filter(x=>x.w!==w.w&&x.img!==w.img)).slice(0,3);return{type,w,others}}
function station(){const i=S.pos;const pl=S.places[i];S.qs=Array.from({length:S.C.q},()=>makeQ(pick(S.C.types)));S.qi=0;S.res=[];
  S.card=SW.modal(`<div class="qc"><div class="qh">${SW.pic(pl[0])}<h3>Trạm ${i+1}: ${pl[1]}</h3></div><div class="dots" id="dots"></div><div id="qbody"></div><div class="qtimer" id="qtm"></div></div>`,'center');
  $('#ov').onclick=null;ask()}
function dots(){$('#dots').innerHTML=S.qs.map((q,j)=>`<i class="${S.res[j]===1?'ok':S.res[j]===0?'no':j===S.qi?'cur':''}"></i>`).join('')}
function timer(sec){S.tm&&S.tm.stop();S.tm=null;const box=$('#qtm');if(!sec){box.innerHTML='';return}box.innerHTML='<div class="bar"><i style="width:100%"></i></div>';
  S.tm=SW.timer(sec,(l,T)=>{const b=$('#qtm .bar');if(b){b.querySelector('i').style.width=l/T*100+'%';b.classList.toggle('low',l/T<.3)}},()=>{if(S&&!S.lock)answer(false,'⏰ Hết giờ!')})}
function ask(){const q=S.qs[S.qi];S.lock=false;S.q=q;dots();const B=$('#qbody');const w=q.w;const opts=shuffle([w].concat(q.others));q.opts=opts;
  if(q.type==='p2w'){B.innerHTML=`<p class="note">Nhìn hình, chọn từ đúng</p><div class="qbig">${SW.pic(w.img)}</div><div class="opts">${opts.map((o,k)=>`<button class="opt" data-o="${k}">${esc(o.w)}</button>`).join('')}</div>`}
  else if(q.type==='w2p'){B.innerHTML=`<p class="note">Nghe và chọn hình đúng</p><button class="pb blue" data-hear>🔊 Nghe lại</button><div class="opts">${opts.map((o,k)=>`<button class="opt" data-o="${k}">${SW.pic(o.img)}</button>`).join('')}</div>`;setTimeout(()=>S&&S.q===q&&SW.say(w.w),300)}
  else if(q.type==='tf'){q.truth=Math.random()<.5;q.said=q.truth?w:q.others[0];B.innerHTML=`<p class="note">Nghe: đúng là hình này không?</p><div class="qbig">${SW.pic(w.img)}</div><div class="qtxt">“${esc(q.said.w)}”? <button class="say" data-hear>🔊</button></div><div class="opts"><button class="opt" data-tf="1">✔ Yes</button><button class="opt" data-tf="0">✘ No</button></div>`;setTimeout(()=>S&&S.q===q&&SW.say(q.said.w),300)}
  else if(q.type==='miss'){const L=w.w.split('');const idx=shuffle(L.map((_,k)=>k)).slice(0,Math.min(2,Math.max(1,L.length-2))).sort((a,b)=>a-b);q.L=L;q.idx=idx;q.k=0;
    B.innerHTML=`<p class="note">Điền chữ còn thiếu</p><div class="qbig">${SW.pic(w.img)}</div><div class="letters" id="lets"></div><div class="opts" id="lopts"></div>`;vMiss()}
  else if(q.type==='scr'){q.L=w.w.split('');q.sh=shuffle(q.L.map((c,k)=>({c,k})));if(q.sh.map(x=>x.c).join('')===w.w)q.sh.reverse();q.put=[];
    B.innerHTML=`<p class="note">Xếp chữ cái thành từ đúng</p><div class="qbig">${SW.pic(w.img)}</div><div class="letters" id="lets"></div><div class="letters" id="pool"></div>`;vScr()}
  else if(q.type==='type'){B.innerHTML=`<p class="note">Nhìn hình, nghe rồi gõ từ</p><div class="qbig">${SW.pic(w.img)}</div><button class="pb blue sm" data-hear>🔊 Nghe</button><p>${w.w.split('').map(()=>'_').join(' ')}</p><input class="typ" id="typ" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row" style="justify-content:center"><button class="pb go" id="typOk">✔ Kiểm tra</button></div>`;
    const inp=$('#typ');setTimeout(()=>inp&&inp.focus(),50);inp.onkeydown=e=>{if(e.key==='Enter')$('#typOk').click()};setTimeout(()=>S&&S.q===q&&SW.say(w.w),300)}
  timer(S.C.sec*(q.type==='type'||q.type==='scr'?1.6:1));
  S.card.onclick=qClick}
function vMiss(){const q=S.q;$('#lets').innerHTML=q.L.map((c,k)=>{const j=q.idx.indexOf(k);if(j<0||j<q.k)return`<span class="lb">${esc(c)}</span>`;return`<span class="lb blank ${j===q.k?'cur':''}">?</span>`}).join('');
  if(q.k>=q.idx.length){$('#lopts').innerHTML='';return}const need=q.L[q.idx[q.k]];const pool='abcdefghijklmnopqrstuvwxyz'.split('').filter(c=>c!==need.toLowerCase());const o=shuffle([need].concat(shuffle(pool).slice(0,3)));q.lo=o;
  $('#lopts').innerHTML=o.map((c,k)=>`<button class="opt" data-l="${k}">${esc(c)}</button>`).join('')}
function vScr(){const q=S.q;$('#lets').innerHTML=q.L.map((c,k)=>`<span class="lb ${k<q.put.length?'':'blank'}">${k<q.put.length?esc(q.L[k]):''}</span>`).join('');$('#pool').innerHTML=q.sh.map((x,k)=>`<button class="lb" data-s="${k}" ${x.used?'style="visibility:hidden"':''}>${esc(x.c)}</button>`).join('')}
function qClick(e){if(!S||S.lock)return;const q=S.q,t=e.target;const o=t.closest('[data-o]'),tf=t.closest('[data-tf]'),l=t.closest('[data-l]'),s=t.closest('[data-s]');
  if(t.closest('[data-hear]')){SW.say(q.type==='tf'?q.said.w:q.w.w);return}
  if(o){const ok=q.opts[+o.dataset.o]===q.w;o.classList.add(ok?'ok':'no');if(!ok)$$('.opt').forEach((b,k)=>{if(q.opts[k]===q.w)b.classList.add('ok')});answer(ok);return}
  if(tf){const ok=(tf.dataset.tf==='1')===q.truth;tf.classList.add(ok?'ok':'no');answer(ok,ok?'':(q.truth?'Đúng là “'+esc(q.w.w)+'” mà!':'Hình này là “'+esc(q.w.w)+'”'));return}
  if(l){const c=q.lo[+l.dataset.l];if(c===q.L[q.idx[q.k]]){q.k++;SW.sfx('tap');vMiss();if(q.k>=q.idx.length)answer(!q.wr)}else{q.wr=1;l.classList.add('no');SW.sfx('no');if(S.C.sec)answer(false,'Từ đúng: '+esc(q.w.w))}return}
  if(s){const x=q.sh[+s.dataset.s];if(x.c===q.L[q.put.length]){x.used=1;q.put.push(x.c);SW.sfx('tap');vScr();if(q.put.length===q.L.length)answer(!q.wr)}else{q.wr=1;s.classList.add('shake');SW.sfx('no');setTimeout(()=>s.classList.remove('shake'),400)}return}
  if(t.id==='typOk'){const v=$('#typ').value.trim().toLowerCase();if(!v)return;answer(v===q.w.w.toLowerCase(),'Từ đúng: <b>'+esc(q.w.w)+'</b>')}}
function answer(ok,msg){if(!S||S.lock)return;S.lock=true;S.tm&&S.tm.stop();const q=S.q;S.res[S.qi]=ok?1:0;dots();
  if(ok){S.ok++;S.coins+=S.lv+1;SW.good();SW.sfx('ok');SW.say(q.w.w)}else{S.bad++;SW.bad();SW.sfx('no');S.hp--;SW.toast((msg||'Chưa đúng! Đáp án: <b>'+esc(q.w.w)+'</b>')+' · mất 1 ❤️',1800);SW.say(q.w.w)}
  hud();setTimeout(()=>{if(!S)return;if(S.hp<=0){SW.close();SW.line('a_lose','g');SW.finish(0,'Hết tim rồi! Nghỉ chút rồi phiêu lưu lại nhé 💪');stop();return}
    S.qi++;if(S.qi<S.qs.length){ask();return}
    SW.close();if(S.isBoss){treasure();return}const all=S.res.every(x=>x);SW.line(all?'a_well':'a_try','g');if(all){S.coins+=2;SW.toast('🌟 Qua trạm hoàn hảo! +2 xu')}S.pos++;vNodes();moveHero(S.pos-1);hud();
    if(S.pos>=S.C.st){setTimeout(()=>{if(!S)return;moveHero(S.pos);vNodes()},700)}},ok?1100:2000)}
function boss(){S.qs=Array.from({length:5},()=>makeQ(pick(['w2p','p2w','miss'])));S.qi=0;S.res=[];S.isBoss=1;
  S.card=SW.modal(`<div class="qc boss"><img class="pxi mon" src="${PX.cast('monster','angry')}"><h3>Quái vật canh kho báu!</h3><div class="dots" id="dots"></div><div id="qbody"></div><div class="qtimer" id="qtm"></div></div>`,'center');
  SW.line('a_boss','g').then(()=>S&&ask());S.C={...S.C,sec:10}}
function treasure(){SW.close();SW.line('a_win','b');const r=(S.ok)/(S.ok+S.bad||1);const st=S.hp===3&&r>=.9?3:S.hp>=2?2:1;
  SW.finish(st,'Em tìm được kho báu rồi! 💎',`<p style="font-size:1.3rem">${SW.pic('1f48e')} ${SW.pic('1f4b0')} <span class="coins"><img class="px" data-px="1fa99"> ${S.coins} xu</span></p>`);stop()}
SW.GAMES.adventure={title:'Phiêu lưu khám phá',en:'ADVENTURE',host:'explorer',
 story:'Đeo ba lô lên và đi tìm kho báu! Mỗi trạm trên đường (rừng, làng nấm, cầu cầu vồng, hang tối…) có 3 thử thách tiếng Anh với từ vựng của unit đã chọn. Sai mất 1 tim ❤️, hết 3 tim là phải đi lại. Level 3 có quái vật canh kho báu!',
 levels:[{t:'Nhà thám hiểm nhí',d:'5 trạm · nhìn hình chọn từ, nghe chọn hình, đúng/sai · không tính giờ'},{t:'Thợ săn kho báu',d:'7 trạm · nghe, điền chữ thiếu, xếp chữ cái · 20 giây mỗi câu'},{t:'Anh hùng dũng cảm',d:'8 trạm · tự gõ từ, xếp chữ, điền chữ · 15 giây · đấu quái vật 5 câu'}],
 start(el,lv){stop();if(!$('#av-css')){const s=document.createElement('style');s.id='av-css';s.textContent=css;document.head.appendChild(s)}begin(el,lv)},stop};
})();
