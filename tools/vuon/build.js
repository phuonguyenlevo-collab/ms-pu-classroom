/* Gộp ve.js + art.js + roi.js + cham.js + nhoc.js + canh.css + nen.js thành vuon/vuon.js: node tools/vuon/build.js */
const fs=require('fs'),R=__dirname+'/',d=f=>fs.readFileSync(R+f,'utf8');
const css=d('canh.css').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n+/g,'\n').trim();
fs.writeFileSync(R+'../../vuon/vuon.js','/* Máy tự gộp từ tools/vuon/ (node tools/vuon/build.js), đừng sửa thẳng file này */\n'+d('ve.js')+'\n'+d('art.js')+'\n'+d('roi.js')+'\n'+d('cham.js')+'\n'+d('nhoc.js')+'\n'+d('nen.js').replace('/*CANH*/',()=>css.replace(/[\\`$]/g,'\\$&')));
console.log(fs.statSync(R+'../../vuon/vuon.js').size);
