/* Gom câu ngữ pháp nền tảng (4 bài) cho ADVENTURE WORLD lớp 6: node tools/g6_hk2/quest_data.js → bai/ta6/quest/gram.js
   Từ vựng / họ từ / ngữ pháp Unit 7–12 dùng thẳng ../game/data.js. q = câu, o[0] = đáp án đúng, y = giải thích, v = nghĩa (chỉ hiện sau khi trả lời) */
const fs=require('fs'),path=require('path');const B=path.resolve(__dirname,'../../bai');
const L=[['to-be','am · is · are'],['present-simple','Present simple'],['present-continuous','Present continuous'],['this-there','This · that · there is']];
const strip=s=>String(s==null?'':s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(),VN=/[À-ỹĂăĐđĨĩŨũƠơƯư]/;const OUT={};
for(const [d,t] of L){const w={PU:{sfx(){}}};w.window=w;const rd=f=>fs.readFileSync(`${B}/nen-tang/${d}/${f}.js`,'utf8');
 new Function('window','localStorage','document',rd('data'))(w,{getItem(){},setItem(){}},{});new Function('window','localStorage','document','with(window){'+rd('practice')+'}')(w,{getItem(){},setItem(){}},{});
 const S=(w.LESSON.stages||w.LESSON.ST||w.STAGES||[]).concat(w.PRACTICE||w.LESSON.practice||w.LESSON.P||[]);const Q=[],R=[],seen=new Set();
 S.forEach(s=>(s.items||[]).forEach(it=>{if(it.t==='mc'){const q=strip(it.q),o=it.o.map(strip);if((q.match(/___/g)||[]).length!==1||VN.test(q)||o.some(x=>VN.test(x)||x.length>20||/…|\//.test(x))||q.length>80||it.pic||it.mini||it.img||seen.has(q))return;seen.add(q);Q.push({q,o,y:strip(it.g),v:strip(it.v)})}
  if(it.t==='or'){const s=strip(it.s);const n=s.split(' ').length;if(n<4||n>9||VN.test(s)||seen.has(s)||(it.alt&&it.alt.length))return;seen.add(s);R.push([s,strip(it.v)])}}));
 OUT[d]={t,Q,R};console.log(d,'câu chọn',Q.length,'câu ghép',R.length,Object.keys(w).join(),Object.keys(w.LESSON).join())}
fs.mkdirSync(B+'/ta6/quest',{recursive:true});fs.writeFileSync(B+'/ta6/quest/gram.js','/* sinh từ tools/g6_hk2/quest_data.js */\nwindow.QG='+JSON.stringify(OUT)+';\n');
