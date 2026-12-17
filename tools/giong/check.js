// node check.js <lessonPath> : mở bài, bấm các nút nghe, đếm câu nào phát mp3 / giọng máy
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage();
await p.addInitScript(()=>{sessionStorage.setItem('pu-session',JSON.stringify({name:'',mode:'solo',roster:[]}));
  window.__log=[];const A=window.Audio;window.Audio=function(s){const a=new A(s);window.__log.push(['mp3',String(s).split('/').slice(-3).join('/')]);return a};
  const ss=speechSynthesis;});
await p.goto('http://localhost:8765/'+process.argv[2]);await p.waitForTimeout(1500);
try{await p.click('text=Tiếp tục như bài',{timeout:1500});await p.waitForTimeout(1500)}catch(e){}
await p.evaluate(()=>{const o=speechSynthesis.speak;});
// hook system speech fallback (after pu-kit patched)
await p.evaluate(()=>{const SU=window.SpeechSynthesisUtterance;const op=SU.prototype;});
for(const t of (process.argv[4]||'').split('|').filter(Boolean)){try{await p.click('text='+t,{timeout:1500});await p.waitForTimeout(800)}catch(e){console.log('noclick',t)}}
await p.waitForTimeout(9000);
const sel=process.argv[3]||'[data-say]';
const n=await p.evaluate(async(sel)=>{const els=[...document.querySelectorAll(sel)].slice(0,120);
 const VK=t=>String(t||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/[’‘]/g,"'").toLowerCase().replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').replace(/^[\s']+|[\s']+$/g,'');
 const VH=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
 const S=new Set(window.PU_VOICE||[]);const sp=speechSynthesis.speak;
 speechSynthesis.speak=function(u){if(!S.has(VH(VK(u.text))))window.__log.push(['SYS',u.text]);return sp.call(this,u)};
 for(const e of els){e.click();await new Promise(r=>setTimeout(r,250));speechSynthesis.cancel()}return els.length},sel);
const L=await p.evaluate(()=>window.__log);console.log('clicked',n);
const c={mp3:0,SYS:0};L.forEach(x=>c[x[0]]++);console.log(c);L.filter(x=>x[0]=='SYS').slice(0,15).forEach(x=>console.log('  SYS:',x[1].slice(0,100)));
await b.close()})();
