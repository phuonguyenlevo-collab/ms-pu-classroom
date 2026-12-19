const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [f,o,lab] of [['de.html','Unit7-Natural-wonders-TA9_DE.pdf','Unit 7 · Natural Wonders of the World · Worksheet'],['key.html','Unit7-Natural-wonders-TA9_KEY.pdf','Unit 7 · Natural Wonders of the World · Answer Key']]){
 await p.goto('file:///tmp/u7w/'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:'/tmp/u7w/'+o,format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
  footerTemplate:`<div style="font-size:7px;width:100%;padding:0 12mm;display:flex;justify-content:space-between;font-family:sans-serif;color:#562400"><span><b>✦ Ms.Uyên (Pu) Classroom</b> · ${lab}</span><span>Trang <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
  margin:{top:'11mm',bottom:'13mm',left:'12mm',right:'12mm'}});}
await b.close()})();
