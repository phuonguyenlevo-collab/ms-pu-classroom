const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [f,o,lab] of [['de.html','GS8-Unit7-Environmental-Protection_DE.pdf','Unit 7 · Environmental Protection · Worksheet'],['key.html','GS8-Unit7-Environmental-Protection_KEY.pdf','Unit 7 · Environmental Protection · Answer Key']]){
 await p.goto('file:///home/user/u7/'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:'/home/user/u7/'+o,format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
  footerTemplate:`<div style="font-size:7px;width:100%;padding:0 13mm;display:flex;justify-content:space-between;font-family:sans-serif"><span><b>✦ Ms.Uyên (Pu) Classroom</b> · ${lab}</span><span>Trang <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
  margin:{top:'13mm',bottom:'15mm',left:'13mm',right:'13mm'}});}
await b.close()})();
