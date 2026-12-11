const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [f,o,lab] of [['de.html','De-cuong-HK1-Tieng-Anh-8_DE.pdf','Đề cương ôn tập Cuối HK1 · Tiếng Anh 8'],['key.html','De-cuong-HK1-Tieng-Anh-8_KEY.pdf','Đề cương Cuối HK1 · Tiếng Anh 8 · Answer Key']]){
 await p.goto('file:///home/user/g8w/'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.pdf({path:'/home/user/g8w/'+o,format:'A4',printBackground:true,displayHeaderFooter:true,headerTemplate:'<span></span>',
  footerTemplate:`<div style="font-size:7px;width:100%;padding:0 13mm;display:flex;justify-content:space-between;font-family:sans-serif"><span><b>✦ Ms.Uyên (Pu) Classroom</b> · ${lab}</span><span>Trang <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
  margin:{top:'13mm',bottom:'15mm',left:'13mm',right:'13mm'}});}
await b.close()})();
