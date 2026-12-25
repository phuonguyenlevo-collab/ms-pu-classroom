const {chromium}=require('playwright');const fs=require('fs');
module.exports=async(vp,fn,opt={})=>{const b=await chromium.launch();const c=await b.newContext({viewport:vp,hasTouch:!!opt.touch});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300),(e.stack||'').split('\n')[1]));
await p.route('**/ta6/app.js*',r=>{let s=fs.readFileSync('/home/user/ms-pu-classroom/bai/ta6/app.js','utf8');const i=s.lastIndexOf('}');s=s.slice(0,i)+';window.__t={S,SECS,DAYS,ITEMS,get D(){return D},goSec,starOf,build,secOf,WALL,WFW,renderAll,LEARN,dNext};'+s.slice(i);r.fulfill({body:s,contentType:'text/javascript'})});
await p.route('**script.google.com**',r=>r.abort());
await p.goto('http://localhost:8123/bai/ta6/'+(process.env.UN||'u07')+'/');await p.waitForTimeout(700);await p.getByText('Lớp 1 học sinh').click();await p.waitForTimeout(300);
const i=p.locator('input:visible').first();await i.fill('An');await i.press('Enter');await p.waitForTimeout(400);
if(!await p.evaluate(()=>!!window.__t)){const t=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText).join(' | '));console.log('btn',t);await p.getByText(/Vào bài|Bắt đầu|Vào học/).first().click().catch(e=>console.log(e.message.slice(0,100)));}
await p.waitForFunction(()=>window.__t,{timeout:8000});await p.waitForTimeout(500);await fn(p);await b.close()};
