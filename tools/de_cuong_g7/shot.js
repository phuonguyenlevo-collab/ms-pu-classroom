const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route(/script\.google\.com/,r=>r.fulfill({status:200,body:'{}'}));
await p.goto('http://localhost:8765/bai/oUvbetnUQUueUt6eqDlgIq/');
await p.click('[data-k=solo]');await p.fill('#puName','Test');await p.click('#puGo');await p.waitForTimeout(1500);
const secs=process.argv.slice(2);
for(const s of secs){await p.click(`[data-sec="${s}"]`);await p.waitForTimeout(500);
 // click show meanings on first item
 const btn=await p.$('[data-x="allm"]');if(btn)await btn.click();
 const k=await p.$('[data-x="key"]');if(k)await k.click();
 await p.waitForTimeout(300);await p.screenshot({path:`/home/user/g7w/pv/w_${s}.png`});}
console.log('errors',JSON.stringify(errs));await b.close()})();
