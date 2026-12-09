/* Nhạc nền dùng chung cho trang chủ + mọi bài — Ms.Uyên (Pu) Classroom
   Nguồn: hộp nhạc Silent Night (có sẵn) hoặc link YouTube cô dán vào. Có thanh âm lượng.
   Lưu trên máy (localStorage): pu-music on/off · pu-music-src box|yt · pu-music-yt link · pu-music-vol 0–100 · pu-music-pos chỗ đang phát */
(function(){
if(window.PUM)return;
const LS={g(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const CFG=window.PU_CONFIG||{};
const S={on:LS.g('pu-music','off')==='on',src:LS.g('pu-music-src',CFG.musicYT?'yt':'box'),yt:LS.g('pu-music-yt',CFG.musicYT||''),vol:+LS.g('pu-music-vol','45')};
const subs=[];const emit=()=>subs.forEach(f=>{try{f(S)}catch(e){}});

/* ---------- đọc link YouTube ---------- */
function parseYT(u){u=String(u||'').trim();if(!u)return null;
  let id=null,list=null;
  try{const x=new URL(u.includes('://')?u:'https://'+u);list=x.searchParams.get('list');
    if(/youtu\.be$/.test(x.hostname))id=x.pathname.slice(1).split('/')[0];
    else if(x.searchParams.get('v'))id=x.searchParams.get('v');
    else{const m=x.pathname.match(/\/(embed|shorts|live|v)\/([\w-]{6,})/);if(m)id=m[2]}
  }catch(e){if(/^[\w-]{11}$/.test(u))id=u}
  if(!id&&!list)return null;return{id,list}}

/* ---------- hộp nhạc Silent Night ---------- */
let AC=null,MG=null,loopT=null;
const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
const N={C4:262,D4:294,E4:330,F4:349,G4:392,A4:440,B4:494,C5:523,D5:587,E5:659,F5:698,G2:98,F2:87,C3:131};
const MEL=[['G4',1.5],['A4',.5],['G4',1],['E4',3],['G4',1.5],['A4',.5],['G4',1],['E4',3],['D5',2],['D5',1],['B4',3],['C5',2],['C5',1],['G4',3],['A4',2],['A4',1],['C5',1.5],['B4',.5],['A4',1],['G4',1.5],['A4',.5],['G4',1],['E4',3],['A4',2],['A4',1],['C5',1.5],['B4',.5],['A4',1],['G4',1.5],['A4',.5],['G4',1],['E4',3],['D5',2],['D5',1],['F5',1.5],['D5',.5],['B4',1],['C5',3],['E5',3],['C5',1],['G4',1],['E4',1],['G4',1.5],['F4',.5],['D4',1],['C4',6]];
const BASS=['C3','C3','G2','C3','F2','C3','F2','C3','G2','C3','C3','C3','C3','C3'],BEAT=.62;
const boxGain=()=>Math.pow(S.vol/100,1.3)*1.7;
function tone(f,t,d,v,type){const c=ac();if(!c||!MG)return;const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t;o.type=type||'sine';o.frequency.setValueAtTime(f,T);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.03);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(MG);o.start(T);o.stop(T+d+.05)}
const chime=(f,t,d,v)=>{tone(f,t,d,v);tone(f*2,t,d*.6,v*.18);tone(f*3.01,t,d*.35,v*.06)};
function boxPlay(){const c=ac();if(!c)return;clearTimeout(loopT);if(!MG){MG=c.createGain();MG.gain.value=boxGain();MG.connect(c.destination)}
  let t=.1;MEL.forEach(([n,b])=>{chime(N[n],t,Math.max(1.2,b*BEAT*1.6),.06);t+=b*BEAT});BASS.forEach((n,i)=>tone(N[n],.1+i*3*BEAT,3*BEAT*1.1,.03,'triangle'));loopT=setTimeout(boxPlay,(t+2.5)*1000)}
function boxStop(){clearTimeout(loopT);const m=MG;MG=null;if(!AC||!m)return;const T=AC.currentTime;m.gain.cancelScheduledValues(T);m.gain.setValueAtTime(m.gain.value,T);m.gain.linearRampToValueAtTime(.0001,T+.4);setTimeout(()=>{try{m.disconnect()}catch(e){}},450)}

/* ---------- YouTube ---------- */
let YP=null,ytReady=false,ytKey='',posT=null,ytErr='';
function ytApi(cb){if(window.YT&&YT.Player)return cb();(window.__puYT=window.__puYT||[]).push(cb);
  if(!document.getElementById('pu-yt-api')){const s=document.createElement('script');s.id='pu-yt-api';s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);
    const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{if(prev)try{prev()}catch(e){}(window.__puYT||[]).splice(0).forEach(f=>f())}}}
function ytBox(){let b=document.getElementById('pu-yt');if(!b){b=document.createElement('div');b.id='pu-yt';b.style.cssText='position:fixed;left:-10000px;bottom:0;width:320px;height:180px;pointer-events:none;opacity:0';b.innerHTML='<div id="pu-yt-p"></div>';document.body.appendChild(b)}return b}
function savePos(){try{if(YP&&YP.getCurrentTime&&ytKey){const d=YP.getVideoData&&YP.getVideoData();LS.s('pu-music-pos',JSON.stringify({k:ytKey,v:d&&d.video_id,t:YP.getCurrentTime()|0,i:YP.getPlaylistIndex?YP.getPlaylistIndex():-1}))}}catch(e){}}
function ytPlay(){const p=parseYT(S.yt);if(!p){ytErr='Link YouTube chưa đúng';emit();return}ytErr='';
  const key=(p.id||'')+'|'+(p.list||'');
  if(YP&&ytReady&&key===ytKey){try{YP.setVolume(S.vol);YP.unMute();YP.playVideo()}catch(e){}return}
  if(YP){try{YP.destroy()}catch(e){}YP=null;ytReady=false;ytBox().innerHTML='<div id="pu-yt-p"></div>'}
  ytKey=key;let pos={};try{pos=JSON.parse(LS.g('pu-music-pos','{}'))||{}}catch(e){}const resume=pos.k===key;
  ytApi(()=>{ytBox();
    const vars={autoplay:1,controls:0,disablekb:1,fs:0,playsinline:1,rel:0,iv_load_policy:3,origin:location.origin};
    if(p.list){vars.listType='playlist';vars.list=p.list;vars.loop=1}else{vars.loop=1;vars.playlist=p.id}
    if(resume&&!p.list&&pos.t>3)vars.start=pos.t;
    YP=new YT.Player('pu-yt-p',{width:320,height:180,videoId:p.id||undefined,playerVars:vars,events:{
      onReady:e=>{ytReady=true;try{e.target.setVolume(S.vol);e.target.unMute();if(resume&&p.list&&pos.i>=0){e.target.playVideoAt(pos.i);if(pos.t>3)setTimeout(()=>{try{e.target.seekTo(pos.t,true)}catch(x){}},800)}if(S.on&&S.src==='yt')e.target.playVideo();else e.target.pauseVideo()}catch(x){}emit()},
      onStateChange:e=>{if(e.data===0&&!p.list){try{e.target.seekTo(0,true);e.target.playVideo()}catch(x){}}emit()},
      onError:e=>{ytErr=(e.data===101||e.data===150)?'Video này chủ kênh không cho phát trên web khác — chị chọn video/bài khác nha':'Không phát được video này (link sai hoặc video bị gỡ)';emit()}}});
  });
  clearInterval(posT);posT=setInterval(savePos,4000);}
function ytStop(){savePos();try{YP&&YP.pauseVideo()}catch(e){}}
window.addEventListener('pagehide',savePos);

/* ---------- điều khiển chung ---------- */
function apply(){if(!S.on){boxStop();ytStop();return}
  if(S.src==='yt'&&parseYT(S.yt)){boxStop();ytPlay()}else{ytStop();boxPlay()}}
const PUM=window.PUM={
  get state(){return Object.assign({},S,{err:ytErr,playing:S.on})},
  on:()=>S.on,
  set(v){S.on=!!v;LS.s('pu-music',S.on?'on':'off');apply();emit()},
  toggle(){PUM.set(!S.on)},
  setVolume(v){S.vol=Math.max(0,Math.min(100,+v||0));LS.s('pu-music-vol',S.vol);if(MG&&AC){MG.gain.setTargetAtTime(boxGain(),AC.currentTime,.05)}try{YP&&YP.setVolume&&YP.setVolume(S.vol)}catch(e){}emit()},
  setSource(src,link){if(link!==undefined){S.yt=String(link).trim();LS.s('pu-music-yt',S.yt)}S.src=src==='yt'?'yt':'box';LS.s('pu-music-src',S.src);if(S.src==='yt'&&!parseYT(S.yt)){ytErr=S.yt?'Link YouTube chưa đúng':'';}if(S.on)apply();emit()},
  parseYT,
  onChange(f){subs.push(f)},
  /* bắt đầu phát sau khi người dùng đã bấm vào trang (trình duyệt cho phép phát tiếng) */
  start(){if(!S.on)return;apply();const go=()=>{document.removeEventListener('pointerdown',go,true);if(S.on){if(AC&&AC.state!=='running')AC.resume();apply()}};document.addEventListener('pointerdown',go,true)},
  /* khung chỉnh nhạc: on/off · nguồn · link YouTube · âm lượng */
  panelHTML(){const v=S.vol;return `<div class="pum">
  <div class="pum-r"><button class="pum-on" data-m="tog" aria-pressed="${S.on}">${S.on?'🎵 Đang bật':'🔇 Đang tắt'}</button></div>
  <div class="pum-r pum-src"><label><input type="radio" name="pumsrc" value="box" ${S.src!=='yt'?'checked':''}> 🎼 Hộp nhạc Silent Night</label>
  <label><input type="radio" name="pumsrc" value="yt" ${S.src==='yt'?'checked':''}> ▶️ Bài từ YouTube</label></div>
  <div class="pum-yt" ${S.src==='yt'?'':'hidden'}><input class="pum-link" type="url" placeholder="Dán link YouTube vào đây (video hoặc playlist)" value="${(S.yt||'').replace(/"/g,'&quot;')}"><button data-m="yt">Phát</button></div>
  <div class="pum-err">${ytErr}</div>
  <div class="pum-r pum-vol"><span>🔈</span><input type="range" min="0" max="100" step="1" value="${v}" data-m="vol"><span>🔊</span><b>${v}%</b></div>
  <div class="pum-note">Bật/tắt và âm lượng được nhớ trên máy này — sang bài khác nhạc vẫn phát tiếp.</div></div>`},
  bindPanel(root){if(!root)return;const q=s=>root.querySelector(s);
    const rerender=()=>{const n=q('.pum');if(!n)return;const w=document.createElement('div');w.innerHTML=PUM.panelHTML();n.replaceWith(w.firstElementChild);PUM.bindPanel(root)};
    q('[data-m=tog]').onclick=()=>{PUM.toggle();rerender()};
    root.querySelectorAll('input[name=pumsrc]').forEach(r=>r.onchange=()=>{if(r.value==='yt'){q('.pum-yt').hidden=false;const l=q('.pum-link');if(S.yt&&parseYT(S.yt))PUM.setSource('yt');l.focus()}else{PUM.setSource('box');q('.pum-yt').hidden=true}q('.pum-err').textContent=ytErr});
    const goYT=()=>{const l=q('.pum-link').value.trim();if(!parseYT(l)){ytErr='Link YouTube chưa đúng — chị copy link trên thanh địa chỉ của video nha';q('.pum-err').textContent=ytErr;return}PUM.setSource('yt',l);if(!S.on)PUM.set(true);rerender()};
    q('[data-m=yt]').onclick=goYT;q('.pum-link').onkeydown=e=>{if(e.key==='Enter')goYT()};
    const r=q('[data-m=vol]');r.oninput=()=>{PUM.setVolume(r.value);q('.pum-vol b').textContent=r.value+'%'};
    PUM.onChange(()=>{const e=q('.pum-err');if(e)e.textContent=ytErr});}
};
/* CSS khung nhạc */
const st=document.createElement('style');st.textContent=`.pum{display:flex;flex-direction:column;gap:10px;font-family:inherit;min-width:min(340px,80vw)}
.pum-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.pum-on{border:2.5px solid #111;border-radius:999px;padding:8px 16px;font-weight:900;cursor:pointer;background:#fff;box-shadow:2px 2px 0 #111}.pum-on[aria-pressed=true]{background:#fff3c4}
.pum-src{flex-direction:column;align-items:flex-start;gap:6px}.pum-src label{font-weight:700;cursor:pointer;display:flex;gap:6px;align-items:center}
.pum-yt{display:flex;gap:6px}.pum-link{flex:1;min-width:0;border:2.5px solid #111;border-radius:12px;padding:8px 10px;font:inherit;font-size:14px}.pum-yt button{border:2.5px solid #111;border-radius:12px;background:#1E7F4F;color:#fff;font-weight:900;padding:0 14px;cursor:pointer}
.pum-err{color:#B51D31;font-weight:700;font-size:13px;min-height:0}.pum-err:empty{display:none}
.pum-vol input{flex:1;accent-color:#D7263D;min-width:140px}.pum-vol b{min-width:44px;text-align:right}.pum-note{font-size:12px;opacity:.7}`;
(document.head||document.documentElement).appendChild(st);
})();
