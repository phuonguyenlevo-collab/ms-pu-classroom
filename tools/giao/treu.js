/* Gộp hai bạn nhỏ trêu của khu vườn (tools/vuon/nhoc.js + câu TR trong nen.js) thành giao/treu.js: node tools/giao/treu.js
   Sửa nhoc.js hoặc TR thì chạy lại lệnh này rồi tăng treu.js?v= ở giao/index.html, giao/soan.html */
const fs=require('fs'),R=__dirname+'/../../',d=f=>fs.readFileSync(R+f,'utf8'),TR=d('tools/vuon/nen.js').match(/const TR=(\{.*?\});\n/)[1];
fs.writeFileSync(R+'giao/treu.js','/* Máy tự gộp (node tools/giao/treu.js), đừng sửa thẳng file này */\n'+d('tools/vuon/nhoc.js')+'\n'+d('tools/giao/treu_may.js').replace('/*TR*/',()=>TR));
