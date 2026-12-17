const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.addInitScript(()=>{sessionStorage.setItem('pu-session',JSON.stringify({name:'',mode:'solo',roster:[]}))});
await p.goto('http://localhost:8765/'+process.argv[2]);await p.waitForTimeout(2000);
try{await p.click('text=Tiếp tục như bài',{timeout:1500});await p.waitForTimeout(2000)}catch(e){}
const want=JSON.parse((s=>s.slice(s.indexOf('['),s.lastIndexOf(']')+1))(fs.readFileSync(process.argv[3],'utf8')));
await p.addScriptTag({content:"try{window.__plain=plain}catch(e){};try{window.__hsh=hsh}catch(e){};try{window.__TOP=TOP}catch(e){};try{window.__TEST=TEST}catch(e){};try{window.__LB=LB}catch(e){};try{window.__R=R}catch(e){};try{window.__RP=RP}catch(e){};try{window.__clean=clean}catch(e){};try{window.__SEC=SECS}catch(e){};try{window.__S=SECTIONS}catch(e){};try{window.__DATA=DATA}catch(e){};try{window.__Q=Q}catch(e){}"});
const r=await p.evaluate(([want,process_mode])=>{const plain=window.__plain;const W=new Set(want),out={};
 const XOR=process_mode==='xor';const C=XOR?(t=>String(t).replace(/<[^>]+>/g,'').replace(/…/g,' ').replace(/\bsb\b/g,'somebody').replace(/\bsth\b/g,'something').replace(/\s+/g,' ').trim()):(window.__clean||null);if(!C)return 'noclean';
 const H=XOR?(t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)}):s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
 const seen=new Set();const S=new Set();
 function walk(o,d){if(d>9||o==null)return;if(typeof o==='string'){S.add(o);return}if(typeof o!=='object'||seen.has(o))return;seen.add(o);
   if(o.html&&plain){try{S.add(plain(o.html))}catch(e){}}if(Array.isArray(o.o))o.o.forEach(x=>{if(typeof x==='string')S.add(x)});if(Array.isArray(o.a))S.add(o.a[0]);
   for(const k in o){try{walk(o[k],d+1)}catch(e){}}}
 for(const k of Object.getOwnPropertyNames(window)){if(/^(webkit|on|document|window|self|top|parent|frames|navigator|location|history|screen|performance|crypto|indexedDB|localStorage|sessionStorage|caches|cookieStore|speechSynthesis|chrome|external|visualViewport)/.test(k))continue;try{const v=window[k];if(v&&typeof v==='object')walk(v,0)}catch(e){}}
 for(const nm of ['__TOP','__TEST','__LB','__R','__RP','__SEC','__S','__DATA','__Q'])try{walk(window[nm],0)}catch(e){}
 // gradient lab combos
 if(window.GR&&GR.frac)for(let ri=-12;ri<=12;ri++)for(let ru=-12;ru<=12;ru++)if(ru)S.add(`rise ${ri}, run ${ru}. The gradient is ${GR.frac(ri/ru)}.`);
 for(const s of S){let t;try{t=C(s)}catch(e){continue}const h=H(t);if(W.has(h)&&!out[h])out[h]=t}
 return {n:S.size,out}},[want,process.argv[5]||'']);
if(typeof r==='string'){console.error(r);process.exit(1)}
console.error('strings',r.n,'found',Object.keys(r.out).length,'/',want.length);fs.writeFileSync(process.argv[4],JSON.stringify(r.out));await b.close()})();
