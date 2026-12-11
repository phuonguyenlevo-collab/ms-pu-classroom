const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:2});
await p.goto('file:///home/user/g8w/signs.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
for(let n=1;n<=13;n++){await p.locator('#s'+n).screenshot({path:process.argv[2]+'/sign'+n+'.png'})}
await p.screenshot({path:'/tmp/signs_all.png',fullPage:true});await b.close()})();
