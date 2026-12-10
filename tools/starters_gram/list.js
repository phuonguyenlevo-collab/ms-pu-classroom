const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const out={};
for(const id of process.argv.slice(2)){const p=await b.newPage();
await p.addInitScript(()=>{sessionStorage.setItem('pu-session',JSON.stringify({name:'',mode:'solo',roster:[]}))});
await p.goto('http://localhost:8765/bai/'+id+'/index.html');await p.waitForTimeout(600);
const L=await p.evaluate(()=>window.__speechList());
const H=await p.evaluate(L=>L.map(t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)}),L);
out[id]=L.map((t,i)=>[H[i],t]);console.log(id,L.length)}
fs.writeFileSync('speech.json',JSON.stringify(out));await b.close()})();
