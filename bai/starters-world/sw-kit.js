/* STARTERS WORLD – công cụ dùng chung cho các game mới
   · SW.css: gắn CSS riêng của game · SW.pool: lấy từ vựng có hình của các unit đã chọn
   · nhận giọng nói: SW.speak (nút micro + ô gõ dự phòng), SW.norm/SW.find/SW.polite… để "AI" kiểm tra câu nói */
(function(){
const {$,$$,esc,shuffle,pick}=SW;
SW.css=function(id,text){if(document.getElementById(id))return;const s=document.createElement('style');s.id=id;s.textContent=text;document.head.appendChild(s)};
const simple=x=>x.img&&!/[*+]/.test(x.img);
/* n từ có hình (không trùng). Thiếu thì mượn unit khác. filter(x) tuỳ chọn */
SW.pool=function(n,filter,opt){opt=opt||{};let A=SW.words().filter(x=>x.img&&(opt.combo||simple(x))&&(!filter||filter(x)));
  if(opt.single)A=A.filter(x=>!/\s/.test(x.w)&&!/-/.test(x.w));
  A=shuffle(A);if(A.length>=n)return A.slice(0,n);
  const seen=new Set(A.map(x=>x.w));const more=[];
  (window.SW_UNITS||[]).forEach(u=>u.W.forEach(([w,img,vi])=>{if(seen.has(w))return;const x={w,img,vi,u:u.no,borrow:1};if(!x.img||(!opt.combo&&!simple(x))||(filter&&!filter(x)))return;if(opt.single&&(/\s/.test(w)||/-/.test(w)))return;seen.add(w);more.push(x)}));
  const out=A.concat(shuffle(more).slice(0,n-A.length));if(out.length>A.length&&!opt.quiet)SW.toast(`Your units don’t have many words, so the game borrowed ${out.length-A.length} words from other units 📚`,2400);return out};
SW.n2w=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'][n]||String(n);
const NUMW={a:1,an:1,one:1,two:2,to:2,too:2,three:3,tree:3,four:4,for:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,some:1,'1':1,'2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':8,'9':9,'10':10};
SW.norm=t=>String(t||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/t-shirt/g,'tshirt').replace(/tee shirt/g,'tshirt').replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const forms=(w,it)=>{w=w.toLowerCase().replace('t-shirt','tshirt');const f=new Set([w,w+'s',w+'es']);if(it&&it.pl)f.add(it.pl.toLowerCase());if(/y$/.test(w))f.add(w.slice(0,-1)+'ies');if(w==='mouse')f.add('mice');if(w==='sheep')f.add('sheep');if(w==='fish')f.add('fish');if(w==='child')f.add('children');if(w==='man')f.add('men');if(w==='woman')f.add('women');if(w==='foot')f.add('feet');return[...f]};
/* tìm các món trong câu nói: list = [{w,...}] → [{it,n,at}] (n = số lượng nói trước tên món) */
SW.find=function(text,list){const t=' '+SW.norm(text)+' ';const toks=t.trim().split(' ');const out=[];
  const L=list.slice().sort((a,b)=>b.w.length-a.w.length);const used=[];
  L.forEach(it=>{for(const f of forms(it.w,it)){const re=new RegExp(' '+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' ');const m=re.exec(t);if(!m)continue;const a=m.index,b=a+f.length+1;if(used.some(([x,y])=>a<y&&b>x))continue;used.push([a,b]);
      const before=t.slice(0,a).trim().split(' ').slice(-4);let n=0;for(let i=before.length-1;i>=0;i--){if(NUMW[before[i]]!=null){n=NUMW[before[i]];break}}
      out.push({it,n:n||1,at:a,said:f});break}});
  return out.sort((a,b)=>a.at-b.at)};
SW.polite=t=>/\b(i'?d like|i would like|i like|can i have|could i have|may i have|can i get|i want|i'll have|i will have|please)\b/.test(SW.norm(t));
SW.yes=t=>/\b(yes|yeah|yep|ok|okay|sure|of course|please)\b/.test(SW.norm(t))&&!/\bno\b/.test(SW.norm(t));
SW.no=t=>/\b(no|nope|not)\b/.test(SW.norm(t));
SW.howmuch=t=>/\b(how much|bill|the check|price)\b/.test(SW.norm(t));
SW.has=(t,w)=>{const s=' '+SW.norm(t)+' ';return forms(w).some(f=>s.includes(' '+f+' '))};
/* độ giống giữa câu nói và câu mẫu (0–1) theo từ */
SW.sim=function(said,target){const a=SW.norm(said).split(' ').filter(Boolean),b=SW.norm(target).split(' ').filter(Boolean);if(!b.length)return 0;let k=0;const pool=a.slice();b.forEach(w=>{const i=pool.findIndex(x=>x===w||x.replace(/s$/,'')===w.replace(/s$/,''));if(i>=0){k++;pool.splice(i,1)}});return k/b.length};

/* micro */
SW.canMic=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
SW.mic=function(){if(window.YLE&&YLE.mic)return YLE.mic('en-US');return new Promise((res,rej)=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return rej(new Error('nomic'));const r=new SR();r.lang='en-US';r.interimResults=false;r.maxAlternatives=1;let got='';r.onresult=e=>{got=[...e.results].map(x=>x[0].transcript).join(' ')};r.onerror=e=>rej(new Error(e.error||'mic'));r.onend=()=>res(got);try{r.start()}catch(e){rej(e)}})};
/* khung nói: host = phần tử chứa · o.hint = câu mẫu gợi ý (ẩn tới khi bấm 💡) · trả Promise<string> */
SW.speak=function(host,o){o=o||{};return new Promise(res=>{const id='sk'+Math.random().toString(36).slice(2,7);
  host.innerHTML=`<div class="spk" id="${id}"><button class="mic" data-k="mic"><span>🎤</span><b>${SW.canMic?'Tap and speak':'This device can’t listen'}</b></button>
   <div class="spk-r"><div class="spk-said" data-k="said">${esc(o.ask||'Please speak in English!')}</div>
   <div class="spk-t"><input data-k="in" placeholder="⌨️ or type your answer here…" autocomplete="off"><button class="pb sm go" data-k="send">Send</button>${o.hint?`<button class="pb sm" data-k="hint">💡 Hint</button>`:''}</div>
   ${o.hint?`<div class="spk-h" data-k="hb" hidden>💡 ${o.hint}</div>`:''}</div></div>`;
  const box=$('#'+id);const g=k=>box.querySelector(`[data-k="${k}"]`);let done=false;
  const fin=t=>{if(done||!t||!t.trim())return;done=true;g('said').innerHTML='🗣️ You said: <b>“'+esc(t)+'”</b>';box.classList.add('got');res(t)};
  g('mic').onclick=async()=>{if(done)return;if(!SW.canMic){g('in').focus();SW.toast('This device or browser can’t hear your voice. Type your answer (Chrome/Edge work best).',3200);return}
    SW.stop();g('mic').classList.add('on');g('mic').querySelector('b').textContent='Listening…';
    try{const t=await SW.mic();g('mic').classList.remove('on');g('mic').querySelector('b').textContent='Tap and speak';if(t&&t.trim())fin(t);else{g('said').textContent='🙉 I didn’t catch that. Tap the mic and speak louder!';SW.sfx('no')}}
    catch(e){g('mic').classList.remove('on');g('mic').querySelector('b').textContent='Tap and speak';g('said').textContent=/not-allowed|denied/.test(e.message)?'🔒 Allow the browser to use the mic (the lock icon next to the web address) or type your answer.':'🙉 I couldn’t hear you. Try again or type your answer.'}};
  g('send').onclick=()=>fin(g('in').value);g('in').onkeydown=e=>{if(e.key==='Enter')fin(g('in').value)};
  if(o.hint)g('hint').onclick=()=>{g('hb').hidden=!g('hb').hidden};
  if(!SW.canMic)setTimeout(()=>{try{g('in').focus()}catch(e){}},100)})};
SW.css('swkit-css',`
.spk{display:flex;gap:.8em;align-items:stretch;background:#fff;border:4px solid var(--ink);border-radius:22px;padding:.6em;box-shadow:0 5px 0 var(--ink);flex-wrap:wrap}
.spk .mic{width:7.5em;min-height:6.4em;border-radius:20px;border:4px solid var(--ink);background:linear-gradient(#ff8a8a,#ff5c6c);color:#fff;box-shadow:0 5px 0 var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.1em;font-weight:900}
.spk .mic span{font-size:2.3em;line-height:1}.spk .mic b{font-size:.8rem;text-align:center}
.spk .mic.on{animation:micp 1s infinite;background:linear-gradient(#7ee08a,#3fb85a)}@keyframes micp{50%{transform:scale(1.07)}}
.spk-r{flex:1;min-width:14em;display:flex;flex-direction:column;gap:.45em}
.spk-said{font-size:1.15rem;min-height:1.6em;background:#fff6e0;border:3px dashed #e0c08c;border-radius:14px;padding:.35em .6em}
.spk-t{display:flex;gap:.4em;flex-wrap:wrap}.spk-t input{flex:1;min-width:10em;font:inherit;font-size:1.05rem;border:3px solid var(--ink);border-radius:12px;padding:.3em .6em}
.spk-h{background:#fffbd0;border:3px solid #e8c84a;border-radius:12px;padding:.3em .6em;font-size:1.05rem}
.spk.got .mic{opacity:.5}
.bub{background:#fff;border:3px solid var(--ink);border-radius:18px;padding:.45em .75em;position:relative;box-shadow:0 3px 0 var(--ink);font-size:1.1rem;font-weight:800}
.hearts{letter-spacing:.1em}
.bigq{font-family:'Baloo 2',sans-serif;font-size:1.6rem;font-weight:800;text-align:center}
.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6em}
.opt{background:#fff;border:3px solid var(--ink);border-radius:18px;box-shadow:0 4px 0 var(--ink);padding:.5em;font-weight:900;font-size:1.15rem;display:flex;align-items:center;justify-content:center;gap:.4em;min-height:3.4em}
.opt img{width:2.6em}.opt.ok{background:#b9f0a3}.opt.bad{background:#ffb3b3}
`);
})();
