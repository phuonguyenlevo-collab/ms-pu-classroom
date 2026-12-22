/* 👸 GIẢI CỨU CÔNG CHÚA (bản 2 – 22/12 chị góp ý): game chạy nhảy vượt ải
   - Mỗi level 1 map khác nhau (đồng cỏ · sa mạc · lâu đài đêm), công chúa bị nhốt trong lồng ở cuối map
   - Nhặt vàng; chạm CHÌA KHOÁ phải gõ đúng từ vựng mới lấy được; nhặt GƯƠM rồi chạm QUÁI VẬT phải trả lời đúng câu hỏi mới hạ được
   - Đủ chìa khoá thì mở lồng cứu công chúa · hình 3D Fluent Emoji, khối nổi có mặt trên/mặt bên */
(function(){
const {$,$$,esc,shuffle,pick}=SW;const LN=SW_LINES;
const B3=((SW.cfg&&SW.cfg.base)||'')+'img3d/';
const T=48,H=11;
const MAPS=[
 {n:'Đồng cỏ',sky:['#8fd3ff','#d9f3ff'],hill:'#7bcf6b',hill2:'#a8e39a',top:'#6fd16a',side:'#9b6b3d',side2:'#7a4f2a',mon:['1f577','1f40c'],deco:['1f333','1f338','1f344'],keys:2,mons:2,gap:2,move:0,hint:1},
 {n:'Sa mạc',sky:['#ffcf8a','#fff0d0'],hill:'#e9a75a',hill2:'#f6c98a',top:'#f4d27a',side:'#c98a3e',side2:'#a86e2a',mon:['1f982','1f40d'],deco:['1f335','1f3d4'],keys:3,mons:3,gap:3,move:1,hint:1},
 {n:'Lâu đài đêm',sky:['#2b2d6e','#6a4c93'],hill:'#3d3f8a',hill2:'#57599e',top:'#9aa3b5',side:'#5c6378',side2:'#454b5e',mon:['1f47b','1f987','1f47e'],deco:['1f525'],keys:3,mons:4,gap:3,move:1,lava:1,hint:0}];
const css=`
.stage.princess{background:#000;display:flex;flex-direction:column;position:relative}
.pr-wrap{position:absolute;inset:0;min-height:30em}
.pr-wrap canvas{position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:none}
.pr-hud{position:absolute;left:.6em;top:.5em;display:flex;gap:.4em;z-index:3;flex-wrap:wrap}
.pr-hud span{background:rgba(255,255,255,.92);border:3px solid var(--ink);border-radius:14px;padding:.05em .5em;font-weight:900;display:flex;align-items:center;gap:.25em}
.pr-hud img{width:1.5em}
.pr-pad{position:absolute;left:0;right:0;bottom:.4em;display:flex;justify-content:space-between;padding:0 .8em;z-index:3;pointer-events:none}
.pr-pad div{display:flex;gap:.6em}
.pr-pad button{pointer-events:auto;width:4.2em;height:4.2em;border-radius:50%;border:4px solid var(--ink);background:rgba(255,255,255,.85);font-size:1.6rem;font-weight:900;box-shadow:0 4px 0 var(--ink);touch-action:none;user-select:none}
.pr-pad button.j{background:rgba(255,224,102,.95);width:5em;height:5em}
.pr-q{position:absolute;inset:0;background:rgba(20,10,40,.55);display:none;align-items:center;justify-content:center;z-index:5}
.pr-q.on{display:flex}
.pr-card{background:#fffaf0;border:5px solid var(--ink);border-radius:24px;box-shadow:0 8px 0 var(--ink);padding:1em 1.2em;max-width:30em;width:92%;text-align:center;animation:pop .25s}
@keyframes pop{from{transform:scale(.7)}}
.pr-card h3{margin:.1em 0 .4em;font-family:'Baloo 2';display:flex;align-items:center;justify-content:center;gap:.4em}
.pr-card h3 img{width:2em}.pr-card .big{width:6em;filter:drop-shadow(0 5px 0 rgba(0,0,0,.2))}
.pr-card input{font-size:1.6rem;font-weight:900;text-align:center;width:11em;border:4px solid var(--ink);border-radius:14px;padding:.15em;letter-spacing:.12em}
.pr-card .opts{display:grid;grid-template-columns:1fr 1fr;gap:.5em;margin-top:.6em}
.pr-card .opts button{border:4px solid var(--ink);border-radius:16px;background:#fff;box-shadow:0 4px 0 var(--ink);font-size:1.15rem;font-weight:900;padding:.4em;min-height:3em;display:flex;align-items:center;justify-content:center}
.pr-card .opts button img{width:3.6em}
.pr-card .hn{color:#868e96;letter-spacing:.3em;font-size:1.3rem;font-weight:900}
`;
let S=null;
function stop(){if(!S)return;S.dead=true;if(S.g3){S.g3.dispose();removeEventListener('resize',S.rf3)}cancelAnimationFrame(S.raf);removeEventListener('keydown',S.kd);removeEventListener('keyup',S.ku);S=null}
const IMG={};function img(src){if(!IMG[src]){const i=new Image();i.src=src;IMG[src]=i}return IMG[src]}
const im3=c=>img(B3+c+'.webp');
/* ---------- tạo map ---------- */
function build(lv){const M=MAPS[lv];let seed=lv*97+Date.now()%1000;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const cols=[];const ground=h=>{const c=Array(H).fill('.');for(let r=H-h;r<H;r++)c[r]='#';return c};
  const ent=[];let x=0;const push=(c,n)=>{for(let i=0;i<(n||1);i++){cols.push(c.slice());x++}};
  push(ground(2),8);
  const plan=[];for(let i=0;i<M.keys;i++)plan.push('key');for(let i=0;i<M.mons;i++)plan.push('mon');
  const order=['sword',...shuffle(plan)];
  order.forEach((what,k)=>{
    // chướng ngại trước mỗi mục tiêu
    const ob=pick(M.move?['gap','steps','move','gap']:['gap','steps','gap']);
    if(ob==='gap'){const w=2+(R()<.5?0:1)*(M.gap>2?1:0);const c=ground(0);if(M.lava){c[H-1]='^'}for(let i=0;i<w;i++)push(c);ent.push({t:'coin',x:(x-w/2)*T,y:(H-5)*T})}
    else if(ob==='steps'){push(ground(3),2);push(ground(4),2);const top=H-4;ent.push({t:'coin',x:(x-1.5)*T,y:(top-2)*T});push(ground(3),1);push(ground(2),1)}
    else{const w=4;const c=ground(0);if(M.lava)c[H-1]='^';const x0=x;for(let i=0;i<w;i++)push(c);ent.push({t:'plat',x:x0*T,y:(H-3)*T,w:2*T,x1:x0*T,x2:(x0+w-2)*T,sp:1.2,d:1})}
    push(ground(2),2);
    if(what==='sword'){ent.push({t:'sword',x:(x+1)*T,y:(H-3)*T-6});push(ground(2),4)}
    else if(what==='key'){// chìa khoá trên bục nổi
      const x0=x;push(ground(2),6);const py=H-5;for(let i=1;i<5;i++)cols[x0+i][py]='=';ent.push({t:'key',x:(x0+2.5)*T,y:(py-1)*T});
      for(let i=0;i<3;i++)ent.push({t:'coin',x:(x0+1+i*1.2)*T,y:(py-2.2)*T})}
    else{const x0=x;push(ground(2),8);ent.push({t:'mon',x:(x0+5)*T,y:(H-3)*T,x1:(x0+1)*T,x2:(x0+7)*T,c:pick(M.mon),fly:0,d:-1})}
    for(let i=0;i<3;i++)ent.push({t:'coin',x:(x+.3+i)*T,y:(H-3.4)*T});push(ground(2),2)});
  push(ground(2),3);const cx=x;push(ground(2),9);ent.push({t:'cage',x:(cx+3)*T,y:(H-5)*T});
  // trang trí
  const deco=[];for(let i=4;i<cols.length-4;i+=3+Math.floor(R()*4))if(cols[i][H-2]==='#')deco.push({x:i*T,c:pick(M.deco),s:.7+R()*.6});
  return{cols,ent,W:cols.length*T,deco}}
const solid=(c,r)=>{if(!S||c<0||c>=S.map.cols.length||r>=H)return false;if(r<0)return false;const ch=S.map.cols[c][r];return ch==='#'||ch==='='};
/* ---------- bắt đầu ---------- */
function start(el,lv){const M=MAPS[lv];const map=build(lv);
  const words=SW.pool(10,x=>/^[a-z]{3,9}$/i.test(x.w),{single:1});
  S={lv,M,map,words,wi:0,hero:{x:2*T,y:(H-4)*T,vx:0,vy:0,w:34,h:52,on:false,face:1,inv:0},cam:0,keys:{},gold:0,keyN:0,keyT:M.keys,sword:false,hearts:3,check:2*T,pause:false,t0:performance.now(),last:0,done:false,miss:0};
  el.innerHTML=`<div class="pr-wrap" id="prw"><canvas id="prc"></canvas>
   <div class="pr-hud"><span>${'❤️'.repeat(0)}<b id="hH"></b></span><span><img src="${B3}1fa99.webp"><b id="hG">0</b></span><span><img src="${B3}1f511.webp"><b id="hK">0/${M.keys}</b></span><span id="hS" style="opacity:.35"><img src="${B3}1f5e1.webp">Gươm</span><span>🗺️ ${M.n}</span></div>
   <div class="pr-pad"><div><button data-b="l">◀</button><button data-b="r">▶</button></div><div><button class="j" data-b="j">⤒</button></div></div>
   <div class="pr-q" id="prq"><div class="pr-card" id="prcard"></div></div></div>`;
  const cv=$('#prc');const fit=()=>{const w=$('#prw');if(!w||!S)return;const r=w.getBoundingClientRect();cv.width=r.width*devicePixelRatio;cv.height=r.height*devicePixelRatio;S.sc=cv.height/(H*T)};fit();S.fit=fit;addEventListener('resize',fit);
  S.kd=e=>{if(!S||S.pause)return;const k=e.key;if(['ArrowLeft','ArrowRight','ArrowUp',' ','a','d','w'].includes(k)){S.keys[k==='a'?'ArrowLeft':k==='d'?'ArrowRight':k==='w'||k===' '?'ArrowUp':k]=true;e.preventDefault()}};
  S.ku=e=>{if(!S)return;const k=e.key;S.keys[k==='a'?'ArrowLeft':k==='d'?'ArrowRight':k==='w'||k===' '?'ArrowUp':k]=false};
  addEventListener('keydown',S.kd);addEventListener('keyup',S.ku);
  const map2={l:'ArrowLeft',r:'ArrowRight',j:'ArrowUp'};
  $$('.pr-pad button',el).forEach(b=>{const k=map2[b.dataset.b];const on=e=>{e.preventDefault();S&&(S.keys[k]=true)},off=e=>{e.preventDefault();S&&(S.keys[k]=false)};
    b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
  [...new Set(MAPS.flatMap(m=>m.mon.concat(m.deco)).concat(['1fa99','1f511','1f5e1','1f478','1f3f0','2601','1f525']))].forEach(im3);S.heroImg=img(SW.hero('happy'));S.heroSad=img(SW.hero('sad'));
  hud();SW.say(LN.p_help||'Help!','b');S.raf=requestAnimationFrame(loop);go3d(cv)}
/* 3D thật (three.js); máy không hỗ trợ WebGL thì giữ bản vẽ 2D */
function go3d(cv){const me=S;const base=B3.replace(/img3d\/$/,'');
  import(new URL(base+'three.module.min.js',location.href).href).then(THREE=>{if(S!==me)return;const c3=document.createElement('canvas');c3.id='prc3';cv.after(c3);
    try{S.g3=PR3D(THREE,S,c3,{T,H,B3,heroSrc:SW.hero('happy'),heroSad:SW.hero('sad')});cv.style.display='none';const rf=()=>S&&S.g3&&S.g3.resize();addEventListener('resize',rf);S.rf3=rf}catch(e){c3.remove();console.warn('3D off',e)}}).catch(e=>console.warn('3D off',e))}
function hud(){$('#hH').textContent='❤️'.repeat(Math.max(0,S.hearts))+'🤍'.repeat(Math.max(0,3-S.hearts));$('#hG').textContent=S.gold;$('#hK').textContent=S.keyN+'/'+S.keyT;$('#hS').style.opacity=S.sword?1:.35}
/* ---------- vòng lặp ---------- */
function loop(t){if(!S)return;const dt=Math.min(2,(t-(S.last||t))/16.67);S.last=t;if(!S.pause&&!S.done)step(dt);draw(t);S.raf=requestAnimationFrame(loop)}
function step(dt){const h=S.hero,K=S.keys;const sp=4.3*SW.st.gs**-0;
  h.vx=(K.ArrowRight?sp:0)-(K.ArrowLeft?sp:0);if(h.vx)h.face=Math.sign(h.vx);
  if(K.ArrowUp&&h.on){h.vy=-13.2;h.on=false;SW.sfx('boing')}
  h.vy=Math.min(16,h.vy+.62*dt);
  // di chuyển ngang
  h.x+=h.vx*dt;if(h.x<0)h.x=0;if(h.x>S.map.W-h.w)h.x=S.map.W-h.w;
  let c0=Math.floor(h.x/T),c1=Math.floor((h.x+h.w-1)/T),r0=Math.floor(h.y/T),r1=Math.floor((h.y+h.h-1)/T);
  for(let r=r0;r<=r1;r++){if(h.vx>0&&solid(c1,r)&&S.map.cols[c1][r]==='#'){h.x=c1*T-h.w;break}if(h.vx<0&&solid(c0,r)&&S.map.cols[c0][r]==='#'){h.x=(c0+1)*T;break}}
  // di chuyển dọc
  const oy=h.y;h.y+=h.vy*dt;h.on=false;c0=Math.floor(h.x/T);c1=Math.floor((h.x+h.w-1)/T);
  if(h.vy>=0){const rb=Math.floor((h.y+h.h)/T);for(let c=c0;c<=c1;c++){if(solid(c,rb)&&(S.map.cols[c][rb]==='#'||oy+h.h<=rb*T+1)){h.y=rb*T-h.h;h.vy=0;h.on=true;break}}}
  else{const rt=Math.floor(h.y/T);for(let c=c0;c<=c1;c++){if(solid(c,rt)&&S.map.cols[c][rt]==='#'){h.y=(rt+1)*T;h.vy=0;break}}}
  // bục di động
  S.map.ent.forEach(e=>{if(e.t!=='plat')return;const ox=e.x;e.x+=e.sp*e.d*dt;if(e.x<e.x1||e.x>e.x2){e.d*=-1;e.x=Math.max(e.x1,Math.min(e.x2,e.x))}
    if(h.vy>=0&&h.x+h.w>e.x&&h.x<e.x+e.w&&oy+h.h<=e.y+2&&h.y+h.h>=e.y){h.y=e.y-h.h;h.vy=0;h.on=true;h.x+=e.x-ox}});
  // quái đi tuần
  S.map.ent.forEach(e=>{if(e.t==='mon'&&!e.dead){e.x+=e.d*1.1*dt;if(e.x<e.x1||e.x>e.x2)e.d*=-1}});
  // rơi xuống vực / dung nham
  if(h.y>H*T){hurt(true);return}
  if(h.inv>0)h.inv-=dt;
  // va chạm vật
  for(const e of S.map.ent){if(e.dead||e.t==='plat')continue;const ew=e.t==='cage'?3*T:T*.8,eh=e.t==='cage'?3*T:T*.8;
    if(h.x+h.w>e.x&&h.x<e.x+ew&&((h.y+h.h>e.y&&h.y<e.y+eh)||(e.t==='sword'&&h.y<e.y+eh))){
      if(e.t==='coin'){e.dead=true;S.gold++;SW.sfx('coin');hud()}
      else if(e.t==='sword'){e.dead=true;S.sword=true;SW.sfx('ok');SW.toast('🗡️ Em nhặt được GƯƠM! Giờ có thể đánh quái vật rồi.',2400);hud()}
      else if(e.t==='key'&&!e.wait){askKey(e);return}
      else if(e.t==='mon'&&h.inv<=0){if(S.sword)askMon(e);else{SW.toast('Chưa có gươm! Tìm 🗡️ trước đã nha',1800);hurt(false,e)}return}
      else if(e.t==='cage'&&!e.wait){if(S.keyN<S.keyT){e.wait=60;SW.toast(`Cần đủ ${S.keyT} chìa khoá 🔑 mới mở được lồng! Em có ${S.keyN}.`,2200);SW.sfx('no')}else win();return}}
    if(e.wait)e.wait=Math.max(0,e.wait-dt)}
  if(h.on&&h.x>S.check+4*T)S.check=h.x;
  S.cam=Math.max(0,Math.min(S.map.W-viewW(),h.x-viewW()*.35))}
const viewW=()=>S?($('#prc').width/S.sc):800;
function hurt(fell,e){const h=S.hero;S.hearts--;S.miss++;SW.sfx('hit');SW.bad();hud();h.inv=70;
  if(fell){h.x=Math.max(T,S.check-2*T);h.y=2*T;h.vy=0;while(!solid(Math.floor((h.x+h.w/2)/T),H-2)&&h.x>T)h.x-=T}
  else{h.vy=-8;h.x+=e&&e.x>h.x?-60:60}
  if(S.hearts<=0){S.done=true;setTimeout(()=>{if(!S)return;SW.finish(0,'Ôi, hết tim rồi! Thử lại để cứu công chúa nhé 💪');stop()},700)}}
/* ---------- câu hỏi ---------- */
function nextWord(){const w=S.words[S.wi%S.words.length];S.wi++;return w}
function card(html){S.pause=true;S.keys={};$('#prcard').innerHTML=html;$('#prq').classList.add('on')}
function close(){$('#prq').classList.remove('on');S.pause=false;S.last=0}
function askKey(e){const w=nextWord();const hint=S.M.hint?w.w.split('').map((ch,i)=>i===0||ch===' '?ch:'_').join(' '):'';
  card(`<h3><img src="${B3}1f511.webp">Gõ đúng từ để lấy chìa khoá!</h3>${SW.pic3?SW.pic3(w.img,'big'):SW.pic(w.img,'big')}<p><button class="say" data-say>🔊 Nghe</button></p>${hint?`<p class="hn">${esc(hint)}</p>`:''}
   <input id="kin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type here…"><p><button class="pb go" id="kok">🔑 Mở</button> <button class="pb sm" id="kno">Để sau</button></p>`);
  SW.say(w.w);const inp=$('#kin');setTimeout(()=>inp.focus(),50);
  const go=()=>{if(SW.norm(inp.value)===SW.norm(w.w)){e.dead=true;S.keyN++;SW.good();SW.sfx('ok');hud();close();SW.toast(`🔑 Đúng rồi: <b>${esc(w.w)}</b>! (${S.keyN}/${S.keyT})`,1800);if(S.keyN===S.keyT)SW.toast('Đủ chìa khoá rồi! Chạy tới lồng cứu công chúa 👸',2600)}
    else{S.miss++;SW.bad();SW.sfx('no');inp.classList.add('shake');setTimeout(()=>inp.classList.remove('shake'),400);SW.toast(`Chưa đúng! Đáp án: <b>${esc(w.w)}</b> – chìa khoá bay mất, quay lại thử từ khác nhé`,2600);e.wait=90;S.words.push(w);close();S.hero.x-=50}};
  $('#kok').onclick=go;inp.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Enter')go()};$('#kno').onclick=()=>{e.wait=90;close();S.hero.x-=50};$('[data-say]').onclick=()=>SW.say(w.w)}
function askMon(e){const w=nextWord();const kind=pick(['p2w','w2p','listen']);const opts=shuffle([w].concat(shuffle(S.words.filter(x=>x.w!==w.w)).slice(0,3)));
  const q=kind==='p2w'?`${SW.pic3?SW.pic3(w.img,'big'):''}<p><b>Đây là gì?</b></p>`:kind==='w2p'?`<p style="font-size:1.6rem;font-weight:900">${esc(w.w)}</p><p><b>Chọn hình đúng!</b></p>`:`<p><button class="say" data-say>🔊 Nghe lại</button></p><p><b>Nghe và chọn hình đúng!</b></p>`;
  card(`<h3><img src="${B3}${e.c}.webp">Trả lời đúng để hạ quái vật!</h3>${q}<div class="opts">${opts.map((o,i)=>`<button data-o="${i}">${kind==='p2w'?esc(o.w):(SW.pic3?SW.pic3(o.img):SW.pic(o.img))}</button>`).join('')}</div>`);
  if(kind!=='p2w')SW.say(w.w);const sy=$('[data-say]');if(sy)sy.onclick=()=>SW.say(w.w);
  $$('#prcard [data-o]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.o];
    if(o===w){e.dead=true;SW.good();SW.sfx('hit');SW.sfx('ok');S.gold+=3;hud();close();SW.confetti(14);SW.toast('⚔️ Hạ quái vật rồi! +3 vàng',1600)}
    else{S.miss++;SW.bad();SW.sfx('no');close();SW.toast(`Sai rồi! Đáp án là <b>${esc(w.w)}</b>`,2000);S.words.push(w);hurt(false,e)}})}
function win(){S.done=true;SW.sfx('win');SW.confetti(60);SW.say(LN.p_thanks||'Thank you!','b');
  const st=S.miss<=1?3:S.miss<=4?2:1;setTimeout(()=>{if(!S)return;SW.finish(st,'Em đã cứu được công chúa! 👸✨',`<p>🪙 ${S.gold} vàng · ✘ ${S.miss} lỗi</p>`);stop()},2200)}
/* ---------- vẽ ---------- */
function draw(t){if(S&&S.g3){S.g3.draw(t);return}const cv=$('#prc');if(!cv||!S)return;const g=cv.getContext('2d');const sc=S.sc,M=S.M;const VW=cv.width/sc;
  g.setTransform(1,0,0,1,0,0);const sky=g.createLinearGradient(0,0,0,cv.height);sky.addColorStop(0,M.sky[0]);sky.addColorStop(1,M.sky[1]);g.fillStyle=sky;g.fillRect(0,0,cv.width,cv.height);
  g.setTransform(sc,0,0,sc,0,0);
  // mây / trăng (cuộn chậm)
  const cl=im3(S.lv===2?'1f319':'2601');for(let i=0;i<6;i++){const x=((i*330-S.cam*.15)%(VW+300)+VW+300)%(VW+300)-150;if(cl.complete)g.drawImage(cl,x,30+(i%3)*40,S.lv===2&&i?0:90,S.lv===2&&i?0:90)}
  if(S.lv===2){g.fillStyle='#fff';for(let i=0;i<40;i++){g.globalAlpha=.4+.4*Math.sin(t/500+i);g.fillRect((i*137-S.cam*.05)%VW,(i*53)%220,3,3)}g.globalAlpha=1}
  // đồi 2 lớp (parallax)
  [[M.hill2,.3,140],[M.hill,.55,90]].forEach(([c,k,a])=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H*T);for(let x=0;x<=VW+40;x+=40){const wx=x+S.cam*k;g.lineTo(x,H*T-170-a*.5-Math.sin(wx/260)*a*.6-Math.sin(wx/97)*18)}g.lineTo(VW,H*T);g.fill()});
  g.translate(-S.cam,0);
  // trang trí
  S.map.deco.forEach(d=>{const i=im3(d.c);if(i.complete&&d.x>S.cam-100&&d.x<S.cam+VW+100){const s=T*1.6*d.s;g.drawImage(i,d.x,(H-2)*T-s+6,s,s)}});
  // khối nổi 3D: mặt trước + mặt trên + bóng
  const c0=Math.max(0,Math.floor(S.cam/T)-1),c1=Math.min(S.map.cols.length-1,Math.ceil((S.cam+VW)/T)+1);
  for(let c=c0;c<=c1;c++)for(let r=0;r<H;r++){const ch=S.map.cols[c][r],x=c*T,y=r*T;
    if(ch==='#'){const top=r===0||S.map.cols[c][r-1]!=='#';g.fillStyle=(c+r)%2?M.side:M.side2;g.fillRect(x,y,T,T);
      if(top){g.fillStyle=M.top;g.fillRect(x,y,T,14);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y,T,4);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,y+14,T,5)}
      g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=2;g.strokeRect(x+1,y+1,T-2,T-2)}
    else if(ch==='='){blockP(g,x,y,T,M)}
    else if(ch==='^'){g.fillStyle='#ff6b35';g.fillRect(x,y+10,T,T-10);g.fillStyle='#ffd43b';for(let i=0;i<3;i++)g.fillRect(x+i*16+4,y+6+Math.sin(t/180+c+i)*4,8,8)}}
  // vật
  for(const e of S.map.ent){if(e.dead)continue;if(e.x<S.cam-200||e.x>S.cam+VW+200)continue;const bob=Math.sin(t/300+e.x)*4;
    if(e.t==='plat'){blockP(g,e.x,e.y,e.w,M)}
    else if(e.t==='coin'){const i=im3('1fa99');const w=T*.75*Math.abs(Math.cos(t/350+e.x/90));if(i.complete)g.drawImage(i,e.x+T*.4-w/2,e.y+bob,w,T*.75)}
    else if(e.t==='key'){shadow(g,e.x+20,e.y+T+4);const i=im3('1f511');if(i.complete){g.globalAlpha=e.wait?.4:1;g.drawImage(i,e.x-4,e.y-6+bob,T*1.05,T*1.05);g.globalAlpha=1}}
    else if(e.t==='sword'){shadow(g,e.x+20,e.y+T+2);const i=im3('1f5e1');if(i.complete)g.drawImage(i,e.x-4,e.y-8+bob,T*1.1,T*1.1)}
    else if(e.t==='mon'){shadow(g,e.x+22,e.y+T+4);const i=im3(e.c);if(i.complete){g.save();g.translate(e.x+T/2,e.y+T/2+Math.abs(Math.sin(t/160))*-6);if(e.d>0)g.scale(-1,1);g.drawImage(i,-T*.6,-T*.6,T*1.2,T*1.2);g.restore()}}
    else if(e.t==='cage'){const cs=im3('1f3f0');if(cs.complete)g.drawImage(cs,e.x+T*.6,e.y-T*3.2,T*3.4,T*3.4);const p=im3('1f478');if(p.complete)g.drawImage(p,e.x+T*.5,e.y+T*.6,T*1.8,T*1.8);
      g.strokeStyle='#5b3a29';g.lineWidth=5;g.strokeRect(e.x+T*.3,e.y+T*.3,T*2.4,T*2.4);for(let i=1;i<6;i++){g.beginPath();g.moveTo(e.x+T*.3+i*T*.4,e.y+T*.3);g.lineTo(e.x+T*.3+i*T*.4,e.y+T*2.7);g.stroke()}
      g.fillStyle='#fff';g.strokeStyle='#5b3a29';g.lineWidth=3;g.beginPath();g.roundRect(e.x-T*.4,e.y-T*1.1,T*2.6,T*.8,12);g.fill();g.stroke();g.fillStyle='#5b3a29';g.font='bold 18px Nunito';g.fillText('Help! 🔑 '+S.keyN+'/'+S.keyT,e.x-T*.25,e.y-T*.55)}}
  // nhân vật
  const h=S.hero;shadow(g,h.x+h.w/2,Math.floor((h.y+h.h)/T)*T+2);
  if(!(h.inv>0&&Math.floor(t/90)%2)){const hi=h.inv>0?S.heroSad:S.heroImg;if(hi.complete){g.save();g.translate(h.x+h.w/2,h.y+h.h);if(h.face<0)g.scale(-1,1);const sq=h.on&&h.vx?1+Math.sin(t/60)*.04:1;g.drawImage(hi,-34,-74*sq,68,74*sq);g.restore()}
    if(S.sword){const sw=im3('1f5e1');if(sw.complete){g.save();g.translate(h.x+h.w/2+h.face*24,h.y+24);g.scale(h.face,1);g.rotate(-.6);g.drawImage(sw,-14,-26,40,40);g.restore()}}}}
function blockP(g,x,y,w,M){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+6,y+T*.6+6,w,10);g.fillStyle=M.side;g.fillRect(x,y+12,w,T*.5);g.fillStyle=M.top;g.fillRect(x,y,w,14);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x,y,w,4);g.strokeStyle='#5b3a29';g.lineWidth=3;g.strokeRect(x,y,w,T*.5+12)}
function shadow(g,x,y){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,20,6,0,0,7);g.fill()}
if(/prtest/.test(location.search))window.__pr=()=>S;
SW.GAMES.princess={title:'Giải cứu công chúa',en:'RESCUE THE PRINCESS',host:'peach',
 story:'Công chúa bị nhốt trong lồng ở cuối mỗi vùng đất! Em chạy nhảy vượt ải (◀ ▶ để chạy, ⤒ hoặc phím cách để nhảy), nhặt <b>vàng</b>, nhặt <b>gươm</b> 🗡️. Chạm <b>chìa khoá</b> 🔑 phải <b>gõ đúng từ</b> mới lấy được; chạm <b>quái vật</b> phải <b>trả lời đúng</b> mới hạ được. Đủ chìa khoá thì mở lồng cứu công chúa!',
 levels:[{t:'Đồng cỏ',d:'2 chìa khoá · 2 quái vật · gõ từ có gợi ý chữ đầu'},{t:'Sa mạc',d:'3 chìa khoá · 3 quái vật · vực rộng hơn, bục di động'},{t:'Lâu đài đêm',d:'3 chìa khoá · 4 quái vật · dung nham, gõ từ không gợi ý'}],
 start(el,lv){stop();SW.css('pr2-css',css);start(el,lv)},stop};
})();
