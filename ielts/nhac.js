/* Nhạc nền chung cho Phố IELTS và Phố Collocation + tiếng bấm nút. Tự sinh bằng Web Audio, không cần file nhạc.
   NHAC.button(nút)       gắn khung chỉnh: bật/tắt, Nhạc nền, Giọt mưa (0–100, 50 = mức vừa)
   NHAC.taps(kêu, cửa)    bấm nút, link nào cũng có tiếng; NHAC.last = lúc vừa có tiếng khác nên không kêu chồng
   Lưu trên máy: ie-nhac = 1|0, ie-nhac-vol, ie-mua-vol. Đang đọc bài (thẻ audio) thì nhạc tự nhỏ lại. */
window.NHAC=(function(){
const LS={g:(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let on=LS.g('ie-nhac',0)===1,vol=LS.g('ie-nhac-vol',50),rain=LS.g('ie-mua-vol',50),C=null,G=null,timer=0,btn=null,box=null;
const lv=v=>Math.pow(v/50,1.6);
/* dàn âm thanh: note() = tiếng đàn, drop() = một giọt nước */
function rig(c){const out=c.createGain(),mus=c.createGain(),wet=c.createGain();out.gain.value=0;mus.gain.value=lv(vol);wet.gain.value=lv(rain);mus.connect(out);wet.connect(out);out.connect(c.destination);
 const dl=c.createDelay(1),fb=c.createGain(),lp=c.createBiquadFilter();dl.delayTime.value=.19;fb.gain.value=.28;lp.type='lowpass';lp.frequency.value=2200;dl.connect(lp).connect(fb).connect(dl);lp.connect(wet);
 function note(fr,s,v){const o=c.createOscillator(),q=c.createGain(),f=c.createBiquadFilter();o.type='triangle';o.frequency.value=fr;q.gain.setValueAtTime(0,s);q.gain.linearRampToValueAtTime(v,s+.03);q.gain.exponentialRampToValueAtTime(.0003,s+2.6);f.type='lowpass';f.frequency.value=1300;o.connect(f).connect(q).connect(mus);o.start(s);o.stop(s+2.7)}
 /* giọt nước = bọt khí: tiếng "tõm" rất ngắn, cao dần lên rồi tắt */
 function drop(s,v){const o=c.createOscillator(),q=c.createGain(),f=650*Math.pow(3.2,Math.random()),d=.07+Math.random()*.08;o.type='sine';o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*(1.35+Math.random()*.35),s+d);q.gain.setValueAtTime(0,s);q.gain.linearRampToValueAtTime(v,s+.003);q.gain.exponentialRampToValueAtTime(.0002,s+d);let e=q;if(c.createStereoPanner){e=c.createStereoPanner();e.pan.value=Math.random()*1.4-.7;q.connect(e)}o.connect(q);e.connect(wet);e.connect(dl);o.start(s);o.stop(s+d+.02)}
 let k=0,tn=c.currentTime+.08,td=tn+.4;
 const CH=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,349.2]],R=Math.random;
 function plan(to){const now=c.currentTime;if(tn<now)tn=now+.05;if(td<now)td=now+.05;
  for(;tn<to;tn+=.522,k++){const h=CH[Math.floor(k/8)%4];if(k%8===0){note(h[0]/2,tn,.055);note(h[2]/2,tn+.03,.03)}if(R()<.72)note(h[[0,2,1,3,2,1,3,2][k%8]]*(R()<.3?2:1),tn+R()*.03,.032)}
  for(;td<to;td+=.08-Math.log(1-R()*.98)*.42){if(!rain)continue;const v=.012+R()*R()*.04;drop(td,v);if(R()<.18)drop(td+.07+R()*.06,v*.55)}}
 return {out,mus,wet,plan}}
const glide=(p,v,s)=>{const t=C.currentTime;p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(v,t+s)};
/* giọng đọc đang chạy thì nhạc nhỏ còn 1/3 */
const live=new Set(),PL=HTMLMediaElement.prototype.play;
const duck=()=>{if(C&&on)glide(G.out.gain,live.size?.33:1,.35)};
HTMLMediaElement.prototype.play=function(){if(!live.has(this)){live.add(this);const f=()=>{live.delete(this);['pause','ended','error'].forEach(n=>this.removeEventListener(n,f));duck()};['pause','ended','error'].forEach(n=>this.addEventListener(n,f));duck()}return PL.apply(this,arguments)};
let off=0;
function run(){clearInterval(timer);clearTimeout(off);if(on){try{C=C||new (window.AudioContext||window.webkitAudioContext)();if(C.state!=='running')C.resume();G=G||rig(C);const p=()=>{if(C.state==='running')G.plan(C.currentTime+1.6)};G.plan(C.currentTime+1.6);timer=setInterval(p,400);glide(G.out.gain,live.size?.33:1,1.2)}catch(e){}}
 else if(C){glide(G.out.gain,0,.5);off=setTimeout(()=>{C.close();C=G=null},700)}}
const ic='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 17.5V5.2l10-2v12.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="6.4" cy="17.7" rx="3" ry="2.4" fill="currentColor"/><ellipse cx="16.4" cy="15.7" rx="3" ry="2.4" fill="currentColor"/></svg>';
function paint(){if(btn){btn.innerHTML=ic+'<span>Nhạc</span>';btn.classList.toggle('nh-on',on);btn.title=on?'Nhạc nền đang bật':'Nhạc nền đang tắt'}
 if(box){const t=box.querySelector('#nhT');t.textContent=on?'Đang bật · bấm để tắt':'Bật nhạc nền';t.classList.toggle('nh-on',on);[['nhV',vol],['nhR',rain]].forEach(([i,v])=>{box.querySelector('#'+i).value=v;box.querySelector('#'+i+'o').textContent=v?v+'%':'Tắt'})}}
function set(v){on=v;LS.s('ie-nhac',on?1:0);run();paint()}
function open(v){box.hidden=!v;btn.setAttribute('aria-expanded',v);if(v){const r=btn.getBoundingClientRect(),w=box.offsetWidth;box.style.top=r.bottom+8+'px';box.style.left=Math.max(10,Math.min(innerWidth-w-10,r.right-w))+'px'}}
function button(b){btn=b;b.classList.add('nh-b');b.setAttribute('aria-haspopup','true');b.setAttribute('aria-expanded','false');
 const st=document.createElement('style');st.textContent=`.nh-b{gap:6px}.nh-b.nh-on{background:var(--acc,var(--lamp))!important;color:var(--accT,#4a2c17)!important}
#nhac{position:fixed;z-index:60;width:min(330px,calc(100vw - 20px));padding:16px;border-radius:18px;background:var(--card,var(--paper));color:var(--ink);box-shadow:0 14px 44px #1b183566;font-size:1rem}#nhac[hidden]{display:none}
#nhT{width:100%;min-height:46px;border:0;border-radius:13px;font:inherit;font-weight:800;color:#fff;background:#33796d;cursor:pointer}#nhT.nh-on{background:#7a4a34}
#nhac label{display:flex;justify-content:space-between;font-weight:800;margin-top:14px}#nhac output{font-variant-numeric:tabular-nums}#nhac input{width:100%;height:34px;margin:0;accent-color:#c8463f;cursor:pointer;display:block}[data-t=toi] #nhac input{accent-color:#ffcd7a}`;document.head.append(st);
 box=document.createElement('div');box.id='nhac';box.hidden=true;box.setAttribute('role','group');box.setAttribute('aria-label','Chỉnh nhạc nền');
 box.innerHTML='<button id="nhT" type="button"></button><label for="nhV">Nhạc nền <output id="nhVo"></output></label><input type="range" id="nhV" min="0" max="100" step="5"><label for="nhR">Giọt mưa rơi <output id="nhRo"></output></label><input type="range" id="nhR" min="0" max="100" step="5">';document.body.append(box);
 b.onclick=()=>open(box.hidden);box.querySelector('#nhT').onclick=()=>set(!on);
 box.querySelector('#nhV').oninput=e=>{vol=+e.target.value;LS.s('ie-nhac-vol',vol);if(!on)set(true);if(G)glide(G.mus.gain,lv(vol),.12);paint()};
 box.querySelector('#nhR').oninput=e=>{rain=+e.target.value;LS.s('ie-mua-vol',rain);if(!on)set(true);if(G)glide(G.wet.gain,lv(rain),.12);paint()};
 addEventListener('pointerdown',e=>{if(!box.hidden&&!box.contains(e.target)&&!b.contains(e.target))open(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){open(false);b.focus()}});addEventListener('resize',()=>open(false));
 /* trình duyệt chỉ cho phát nhạc sau lần chạm đầu tiên */
 const wake=()=>{if(on&&(!C||C.state!=='running'))run()};addEventListener('pointerup',wake);addEventListener('keyup',wake);
 paint()}
const api={last:-1e9,button,taps(tap,door){let x=0,y=0;addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY},true);
  addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button,a[href],summary,select,[data-h],[role=button],input[type=checkbox],input[type=radio]');if(!t||t.disabled||(e.detail&&Math.hypot(e.clientX-x,e.clientY-y)>8))return;const at=performance.now();
   setTimeout(()=>{if(api.last<at)(door&&t.matches('[data-h]')?door:tap)()},0)},true)},
 get state(){return{on,vol,rain,ctx:C&&C.state,out:G&&G.out.gain.value}},_rig:rig};
return api})();
