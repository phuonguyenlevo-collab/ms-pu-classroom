/* Gom dữ liệu game từ vựng lớp 6 (bai/ta6/game/data.js) từ data.js của 6 unit: node tools/g6_hk2/game_data.js
   W từ vựng · F họ từ · G ngữ pháp + chọn từ · B câu ghép · nghĩa tiếng Việt chỉ hiện khi đã lộ đáp án */
const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'../../bai/ta6');
const VN=/[À-ỹĂăĐđĨĩŨũƠơƯư]/;const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const OUT={};
for(const n of [7,8,9,10,11,12]){const u='u'+String(n).padStart(2,'0');const D=new Function('window',fs.readFileSync(`${R}/${u}/data.js`,'utf8')+';return {LEARN,SECS,LESSON}')({});
 const pic=e=>{const f=`${R}/${u}/img/${e}.svg`;return e&&fs.existsSync(f)?`../${u}/img/${e}.svg`:''};
 const W=[],seen=new Set();D.LEARN.sets.forEach((s,i)=>s.rows.forEach(r=>{if(seen.has(r.w))return;seen.add(r.w);W.push({w:r.w,img:pic(r.em),vi:r.vi,pos:r.pos,cl:strip(r.cl).replace('@@','___'),ds:r.ds,ex:strip(r.ex),exvi:r.exvi,g:i})}));
 const F=[];D.LEARN.wf.forEach(g=>g.fams.forEach(f=>F.push({r:f.r,w:f.w.map(x=>[x.w,x.pos,x.vi]),q:f.q.map(q=>[strip(q.q).replace('@@','___'),q.a,q.g])})));
 const G=[];D.SECS.filter(s=>['gram','voc','test'].includes(s.part)&&!s.pass&&!s.passage).forEach(s=>s.items.forEach(it=>{if(it.type!=='mcq'||!Array.isArray(it.o)||it.o.length<3||it.pic)return;const q=strip(it.q),o=it.o.map(strip);
  if(!/___/.test(q)||(q.match(/___/g)||[]).length>1||VN.test(q)||o.some(x=>VN.test(x)||x.length>18||/<u>/.test(x))||q.length>95||it.o.some(x=>/<u>|\/.*\//.test(x)))return;
  G.push({q,o:[o[it.a],...o.filter((_,i)=>i!==it.a)],y:strip(it.g),p:s.part==='gram'?1:0})}));
 const B=W.filter(w=>{const k=w.ex.split(' ').length;return k>=4&&k<=10&&!/[–"“]|[.?!] /.test(w.ex)}).map(w=>[w.ex,w.exvi]);
 OUT[n]={t:D.LESSON.title.split('· ')[1],W,F,G,B};console.log(u,'từ',W.length,'không hình',W.filter(w=>!w.img).length,'họ',F.length,'câu họ',F.reduce((a,f)=>a+f.q.length,0),'câu chọn',G.length,'(ngữ pháp',G.filter(g=>g.p).length+')','câu ghép',B.length)}
fs.mkdirSync(R+'/game',{recursive:true});fs.writeFileSync(R+'/game/data.js','/* sinh từ tools/g6_hk2/game_data.js */\nwindow.G6='+JSON.stringify(OUT)+';\n');
