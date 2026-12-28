/* Nhạc nền dùng chung cho trang chủ + mọi bài — Ms.Uyên (Pu) Classroom
   Nguồn: nhạc vườn (8 bài tự soạn, không lời, kèm tiếng thiên nhiên) hoặc link YouTube cô dán vào. Có thanh âm lượng.
   Lưu trên máy (localStorage): pu-music on/off · pu-music-src box|yt · pu-music-yt link · pu-music-vol 0–100 · pu-music-pos chỗ đang phát (YouTube)
   · pu-nhac-bai vuon|luan|mã bài · pu-nhac-tn vuon|tat|mã tiếng · pu-nhac-tnvol 0–100 · pu-music-tpos {b: bài, t: giây} */
(function(){
if(window.PUM)return;
const LS={g(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const CFG=window.PU_CONFIG||{};
const S={on:LS.g('pu-music','off')==='on',src:LS.g('pu-music-src',CFG.musicYT?'yt':'box'),yt:LS.g('pu-music-yt',CFG.musicYT||''),vol:+LS.g('pu-music-vol','45')};
/* pu-chung.js: nhạc chị chọn cho cả web. Ai mở web cũng theo; trên từng máy chỉ bật tắt và chỉnh to nhỏ, tới khi chị chọn lại (pu-nhac-rieng nhớ máy này đã tự chỉnh từ lần chọn nào) */
const NC=()=>{try{const o=JSON.parse(LS.g('pu-chung','null'));return o&&o.nhac?Object.assign({t:o.t},o.nhac):null}catch(e){return null}};
const tuChung=o=>{if(!o||LS.g('pu-nhac-rieng','')===String(o.t||(NC()||{}).t))return;S.on=!!o.on;if(isFinite(o.vol))S.vol=+o.vol;if(isFinite(o.tnvol))S.tnvol=+o.tnvol;S.src=o.src==='yt'?'yt':'box';S.yt=o.yt||'';S.bai=o.bai||'vuon';S.tn=o.tn||'vuon';
 for(const[k,v]of[['pu-music',S.on?'on':'off'],['pu-music-src',S.src],['pu-music-yt',S.yt],['pu-music-vol',S.vol],['pu-nhac-bai',S.bai],['pu-nhac-tn',S.tn],['pu-nhac-tnvol',S.tnvol]])LS.s(k,v)};
const rieng=()=>{const c=NC();if(c&&!PUM.gv)LS.s('pu-nhac-rieng',c.t)};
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

/* ---------- nhạc vườn: mp3 lặp lại, nhớ chỗ đang phát khi sang bài khác ----------
   Đi qua WebAudio để lặp liền mạch và vì iPad không cho chỉnh audio.volume. Số cuối = độ dài vòng lặp (giây). */
const NH={'n-vuon':['Sáng trong vườn','Hộp nhạc và đàn hạc',77.142],'n-dong':['Gió trên đồng cỏ','Piano êm, guitar rải, sáo xa',76.19],'n-lang':['Đường làng chiều','Guitar gỗ và sáo trúc',69.565],'n-ho':['Chiều bên hồ','Đàn tranh, đàn hạc, chuông gió',80],'n-mua':['Mưa nhẹ hiên nhà','Một mình piano, thật khẽ',82.758],'n-nang':['Nắng vườn cây','Guitar vui nhẹ, sáo huýt',65.454],'n-tet':['Xuân về trong vườn','Đàn tranh và sáo cho ngày Tết',66.666],'n-cho':['Chợ hoa ngày Tết','Bài nhạc Tết trước đây',0]};
const TN={vuon:'Theo vườn','tn-dong':'Chim và gió','tn-vuon':'Suối chảy','tn-mua':'Mưa nhẹ','tn-lang':'Chiều quê','tn-dem':'Dế đêm',tat:'Tắt'},LUAN=['n-vuon','n-dong','n-lang','n-ho','n-mua','n-nang'];
S.bai=LS.g('pu-nhac-bai','vuon');if(S.bai!=='vuon'&&S.bai!=='luan'&&!NH[S.bai])S.bai='vuon';
S.tn=LS.g('pu-nhac-tn','vuon');if(!TN[S.tn])S.tn='vuon';S.tnvol=+LS.g('pu-nhac-tnvol','60');tuChung(NC());if(S.bai!=='vuon'&&S.bai!=='luan'&&!NH[S.bai])S.bai='vuon';if(!TN[S.tn])S.tn='vuon';
const ROOT=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
let AC=null,GN=null,GT=null,luan=+LS.g('pu-nhac-luan','0')||0,luanT=null,posI=null;const cur={},BUF={};
const VU=()=>window.VUON,vuon=()=>VU()?VU().vuon:{nhac:'n-vuon',tn:'tn-vuon'};
const baiNao=()=>S.bai==='luan'?LUAN[luan%LUAN.length]:S.bai!=='vuon'?S.bai:VU()&&VU().tet?'n-tet':vuon().nhac;
const tnNao=()=>S.tn==='tat'?null:S.tn!=='vuon'?S.tn:VU()&&VU().toi?'tn-dem':vuon().tn;
const gN=()=>Math.pow(S.vol/100,1.3)*1.5,gT=()=>Math.pow(S.tnvol/100,1.3)*1.2*Math.min(1,S.vol/45);
function boxMk(){if(AC)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  AC=new(window.AudioContext||window.webkitAudioContext)();GN=AC.createGain();GT=AC.createGain();GN.gain.value=gN();GT.gain.value=gT();GN.connect(AC.destination);GT.connect(AC.destination)}
const boxTai=n=>BUF[n]=BUF[n]||fetch(ROOT+(n==='n-cho'?'assets/nhac-tet.mp3':'vuon/a/'+n+'.mp3')).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).catch(()=>{delete BUF[n]});
async function boxLoop(k,name,g){const old=cur[k];if(old&&old.name===name)return;cur[k]=name?{name}:null;
  if(old&&old.s){old.g.gain.setTargetAtTime(0,AC.currentTime,.7);old.s.stop(AC.currentTime+4)}if(!name)return;
  const b=await boxTai(name);if(!b){if(cur[k]&&cur[k].name===name)cur[k]=null;return}if(!cur[k]||cur[k].name!==name||cur[k].s)return;
  const s=AC.createBufferSource(),v=AC.createGain(),len=k==='n'&&NH[name][2]?Math.min(NH[name][2],b.duration):k==='t'?Math.min(36,b.duration):b.duration;let off=0;
  if(k==='n')try{const p=JSON.parse(LS.g('pu-music-tpos','{}'));if(p&&p.b===name)off=p.t%len||0}catch(e){}
  s.buffer=b;s.loop=true;s.loopEnd=len;v.gain.value=0;v.gain.setTargetAtTime(1,AC.currentTime,.9);s.connect(v).connect(g);s.start(0,off);cur[k]={name,s,g:v,t0:AC.currentTime-off,len}}
function boxPos(){const c=cur.n;if(c&&c.s&&AC.state==='running')LS.s('pu-music-tpos',JSON.stringify({b:c.name,t:+((AC.currentTime-c.t0)%c.len).toFixed(1)}))}
function boxVol(){if(!AC)return;GN.gain.setTargetAtTime(gN(),AC.currentTime,.12);GT.gain.setTargetAtTime(gT(),AC.currentTime,.12)}
function boxPlay(){boxMk();if(AC.state!=='running')AC.resume();boxVol();const n=baiNao();boxLoop('n',n,GN);boxLoop('t',tnNao(),GT);clearInterval(posI);posI=setInterval(boxPos,3000);
  clearTimeout(luanT);if(S.bai==='luan')luanT=setTimeout(()=>{luan++;LS.s('pu-nhac-luan',luan);apply();emit()},NH[n][2]*2000)}
function boxStop(){clearInterval(posI);clearTimeout(luanT);if(!AC)return;boxPos();boxLoop('n',null);boxLoop('t',null)}
window.addEventListener('pagehide',boxPos);
/* đổi vườn, sáng/tối, Tết thì nhạc theo vườn cũng đổi */
const noiVuon=()=>{if(VU()&&!noiVuon.x){noiVuon.x=1;VU().onChange(()=>{if(S.on)apply();emit()})}};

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
function apply(){noiVuon();if(!S.on){boxStop();ytStop();return}
  if(S.src==='yt'&&parseYT(S.yt)){boxStop();ytPlay()}else{ytStop();boxPlay()}}
const PUM=window.PUM={
  get state(){return Object.assign({},S,{err:ytErr,playing:S.on})},
  on:()=>S.on,
  gv:false,/* true = đang ở chế độ Giáo viên: hiện đủ phần chọn bài */
  chung(o){const cu=JSON.stringify(S),b=S.on;tuChung(o);if(JSON.stringify(S)===cu)return;boxVol();if(b||S.on)PUM.start(true);emit()},
  set(v){rieng();S.on=!!v;LS.s('pu-music',S.on?'on':'off');apply();emit()},
  toggle(){PUM.set(!S.on)},
  setVolume(v){rieng();S.vol=Math.max(0,Math.min(100,+v||0));LS.s('pu-music-vol',S.vol);boxVol();try{YP&&YP.setVolume&&YP.setVolume(S.vol)}catch(e){}emit()},
  setSource(src,link){rieng();if(link!==undefined){S.yt=String(link).trim();LS.s('pu-music-yt',S.yt)}S.src=src==='yt'?'yt':'box';LS.s('pu-music-src',S.src);if(S.src==='yt'&&!parseYT(S.yt)){ytErr=S.yt?'Link YouTube chưa đúng':'';}if(S.on)apply();emit()},
  chon(bai){rieng();S.bai=NH[bai]||bai==='luan'?bai:'vuon';LS.s('pu-nhac-bai',S.bai);if(S.src!=='box')PUM.setSource('box');else if(S.on)apply();emit()},
  chonTN(t){rieng();S.tn=TN[t]?t:'vuon';LS.s('pu-nhac-tn',S.tn);if(S.on)apply();emit()},
  volTN(v){rieng();S.tnvol=Math.max(0,Math.min(100,+v||0));LS.s('pu-nhac-tnvol',S.tnvol);boxVol();emit()},
  parseYT,
  onChange(f){subs.push(f)},
  /* bắt đầu phát sau khi người dùng đã bấm vào trang (trình duyệt cho phép phát tiếng) */
  start(ep){if(!S.on){if(ep)apply();return}apply();const go=()=>{document.removeEventListener('pointerdown',go,true);if(S.on){apply()}};document.addEventListener('pointerdown',go,true)},
  /* khung chỉnh nhạc: on/off · nguồn · link YouTube · âm lượng */
  panelHTML(){const n=S.src==='yt'?'':baiNao(),yt=S.src==='yt',b=(k,v,t,p,m='')=>`<button data-${k}="${v}" aria-pressed="${!!p}">${t}${m?`<small>${m}</small>`:''}</button>`,
   sl=(m,t,v)=>`<label>${t}<input type="range" min="0" max="100" step="1" value="${v}" data-m="${m}"><b>${v}%</b></label>`;if(!PUM.gv&&!/\/ielts\//.test(location.pathname))return `<div class="pum"><div class="pum-r"><button class="pum-on" data-m="tog" aria-pressed="${S.on}">${S.on?'🎵 Đang bật':'🔇 Đang tắt'}</button><b>${yt?'Nhạc cô chọn hôm nay':NH[n][0]}</b></div><div class="pum-err">${ytErr}</div>
  <div class="pum-vol">${sl('vol','Nhạc',S.vol)}${yt?'':sl('tnvol','Thiên nhiên',S.tnvol)}${VU()?sl('fx','Tiếng đúng, sai',VU().volFx()):''}</div></div>`;return `<div class="pum">
  <div class="pum-r"><button class="pum-on" data-m="tog" aria-pressed="${S.on}">${S.on?'🎵 Đang bật':'🔇 Đang tắt'}</button></div>
  <div class="pum-r pum-src">${b('src','box','🌿 Nhạc vườn',!yt)}${b('src','yt','▶️ YouTube',yt)}</div>
  <div class="pum-yt" ${yt?'':'hidden'}><input class="pum-link" type="url" placeholder="Dán link YouTube vào đây (video hoặc playlist)" value="${(S.yt||'').replace(/"/g,'&quot;')}"><button data-m="yt">Phát</button></div>
  <div class="pum-err">${ytErr}</div>
  <div class="pum-box" ${yt?'hidden':''}><div class="pum-r">${b('bai','vuon','Mỗi vườn một bài',S.bai==='vuon')}${b('bai','luan','Tự đổi bài luân phiên',S.bai==='luan')}</div>
  <h4>Hoặc chọn một bài nghe hoài</h4><div class="pum-g">${Object.entries(NH).map(([k,v])=>b('bai',k,v[0],S.on&&k===n,v[1])).join('')}</div>
  <h4>Tiếng thiên nhiên</h4><div class="pum-r">${Object.entries(TN).map(([k,t])=>b('tn',k,t,k===S.tn)).join('')}</div></div>
  <div class="pum-vol">${sl('vol','Nhạc',S.vol)}${yt?'':sl('tnvol','Thiên nhiên',S.tnvol)}${VU()?sl('fx','Tiếng đúng, sai',VU().volFx()):''}</div>
  <div class="pum-note">Sang bài khác nhạc vẫn phát tiếp.</div></div>`},
  bindPanel(root){if(!root)return;const q=s=>root.querySelector(s);
    const rerender=()=>{const n=q('.pum');if(!n)return;const w=document.createElement('div');w.innerHTML=PUM.panelHTML();n.replaceWith(w.firstElementChild);gan()};
    const goYT=()=>{const l=q('.pum-link').value.trim();if(!parseYT(l)){ytErr='Link YouTube chưa đúng, chị copy link trên thanh địa chỉ của video nha';q('.pum-err').textContent=ytErr;return}PUM.setSource('yt',l);if(!S.on)PUM.set(true);rerender()};
    const gan=()=>{const p=q('.pum');
      p.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const d=b.dataset;
        if(d.m==='tog'){PUM.toggle();rerender()}else if(d.m==='yt')goYT()
        else if(d.src==='yt'){if(S.yt&&parseYT(S.yt)){PUM.setSource('yt');if(!S.on)PUM.set(true);rerender()}else{q('.pum-yt').hidden=false;q('.pum-link').focus()}}
        else if(d.src){PUM.setSource('box');if(!S.on)PUM.set(true);rerender()}
        else if(d.bai){PUM.chon(d.bai);if(!S.on)PUM.set(true);rerender()}
        else if(d.tn){PUM.chonTN(d.tn);if(!S.on)PUM.set(true);rerender()}};
      p.oninput=e=>{const i=e.target,m=i.dataset.m;if(!m)return;i.nextElementSibling.textContent=i.value+'%';if(m==='vol')PUM.setVolume(i.value);else if(m==='tnvol')PUM.volTN(i.value);else if(m==='fx')VU().volFx(i.value)};
      p.onchange=e=>{if(e.target.dataset.m==='fx')VU().sfx('ok')};
      if(q('.pum-link'))q('.pum-link').onkeydown=e=>{if(e.key==='Enter')goYT()}};
    gan();PUM.onChange(()=>{const e=q('.pum-err');if(e)e.textContent=ytErr});}
};
/* CSS khung nhạc */
const st=document.createElement('style');st.textContent=`.pum{--m1:var(--ink,var(--pv-ink,#3a3022));--m2:var(--soft,var(--pv-la,#e3f1e6));--m3:var(--a2,var(--pv-phu,#1f7f78));color:inherit;display:flex;flex-direction:column;gap:10px;font-family:inherit;min-width:min(300px,78vw)}.pum [hidden]{display:none}
.pum button{border:0;border-radius:99px;background:var(--m2);color:inherit;min-height:42px;padding:6px 15px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;box-shadow:none}.pum button[aria-pressed=true],.pum-yt button{background:var(--m3);color:#fff}
.pum-r{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.pum h4{margin:12px 0 7px;font-size:15.5px;font-weight:800}
.pum-g{display:grid;grid-template-columns:1fr 1fr;gap:7px}.pum .pum-g button{border-radius:15px;text-align:left;line-height:1.25;padding:8px 12px}.pum small{display:block;font-weight:600;font-size:13px;opacity:.85}
.pum-yt{display:flex;gap:6px}.pum-link{flex:1;min-width:0;border:2px solid var(--m3);border-radius:12px;padding:8px 10px;font:inherit;font-size:14px;background:#fff;color:#33291f}
.pum-err{color:#b93a28;font-weight:700;font-size:14px}.pum-err:empty{display:none}
.pum-vol{display:grid;gap:4px;margin-top:4px}.pum-vol label{display:grid;grid-template-columns:7.6em 1fr 3em;gap:8px;align-items:center;font-weight:800;font-size:14.5px}.pum-vol input{width:100%;min-width:0;height:34px;accent-color:var(--m3)}.pum-vol b{text-align:right}.pum-note{font-size:13px;opacity:.8}`;
(document.head||document.documentElement).appendChild(st);
})();
