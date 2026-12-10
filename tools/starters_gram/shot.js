const {chromium}=require('playwright');
(async()=>{const [,,lid,tabs,out,w,h]=process.argv;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w||1366,height:+h||900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.addInitScript(()=>{sessionStorage.setItem('pu-session',JSON.stringify({name:'',mode:'group',roster:['Bông','Sóc','Mây','Gấu','Kem','Nấm']}))});
await p.goto('http://localhost:8765/bai/'+lid+'/index.html');await p.waitForTimeout(800);
// gate: try "Lớp 1 học sinh"
const c=await p.$('text=Tiếp tục');if(c){await c.click();await p.waitForTimeout(700)}
await p.evaluate(()=>{});
const btns=await p.$$eval('button',bs=>bs.map(b=>b.textContent.trim()).filter(Boolean).slice(0,30));
console.log('buttons',btns.join(' | ').slice(0,600));
for(const t of tabs.split(',')){ if(!t)continue;
  await p.evaluate(t=>{const b=document.querySelector(`[data-tab="${t}"]`);b&&b.click()},t);await p.waitForTimeout(600);
  await p.screenshot({path:out+'-'+t+'.png'});}
console.log('errors',errs);await b.close()})();
