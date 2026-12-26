// node tools/nen_tang/review_pool.js → bai/nen-tang/review/pool.js: chọn câu từ Phòng luyện của 11 bài cũ (dùng lại mp3 cũ) thành bộ ôn từng chủ điểm + đề tổng hợp
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const T=[['to-be','am, is, are'],['present-simple','Hiện tại đơn'],['present-continuous','Hiện tại tiếp diễn'],['past-simple','Quá khứ đơn'],['will-if','can, will, might, câu if'],['this-there','this, that, there is, there are'],['have-must','have, must, should'],['nouns','a, an, some, any, much, many'],['possessives','Sở hữu'],['comparisons','So sánh'],['prep-wh','Giới từ và câu hỏi Wh-']];
const SETS=4,N=20,TESTS=4,PER=3;
/* đề trộn: câu chia động từ phải có từ báo hiệu, bỏ cụm từ lẻ */
const SIG=/every|always|usually|often|never|sometimes|now|moment|look|listen|quiet|yesterday|last |ago|tomorrow|next |soon|future|in \d{4}| if|^if|than|the most|on \w+days/i;
const OKT=it=>{if(it.t==='ty'){const h=((it.q.match(/\(([^)]*)\)/)||[])[1]||'').split(' / ');return h.includes(it.a[0])||/^the /.test(it.a[0])||SIG.test(it.q)}
 return it.t==='wr'?/^[A-ZÀ-Ỹ].*[.?!]/.test(it.q.replace(/<[^>]+>/g,'')):it.t!=='two'||!/\w+ed\b/.test(it.o.join())};
let h=20261226;const rnd=()=>((h=Math.imul(h^h>>>15,2246822507)+0x6D2B79F5|0)>>>0)/4294967296,mix=a=>a.map(x=>[rnd(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
(async()=>{const root=path.resolve(__dirname,'../..'),d=root+'/bai/nen-tang/',b=await chromium.launch(),out=[],left=[];
for(const [les,ten] of T){const p=await b.newPage();await p.setContent('<div id="app"></div>');await p.evaluate(()=>{window.PU={sfx(){},roster:[]};window.PU_CLASS='t'}).catch(()=>{});
 for(const f of ['data.js','practice.js'])await p.addScriptTag({path:d+les+'/'+f});await p.addScriptTag({content:fs.readFileSync(d+'core.js','utf8').replace("new URL('../audio/',location.href).href","''")});
 const sets=await p.evaluate(()=>LESSON.stages.slice(LESSON.main).filter(s=>!s.read&&!s.bank&&!s.cols).map(s=>s.items.filter(it=>['mc','two','ty','or','fx','wr','tf'].includes(it.t)&&it.v&&it.g&&!it.bl&&!/<(svg|img|table|div|span)|= \?/.test(JSON.stringify(it))&&!/ → /.test(it.q||'')).map(it=>it.t==='mc'?{...it,mn:it.o.map(o=>__gn.mean(o))}:it)));await p.close();
 const seen=new Set(),qs=sets.map(s=>mix(s.filter(it=>{const k=(it.q||'')+(it.s||'')+(it.a||'');return!seen.has(k)&&seen.add(k)})));let flat=[],i=0;while(qs.some(q=>q.length>i)){flat.push(...mix(qs.filter(q=>q.length>i)).map(q=>q[i]));i++}
 console.log(ten,flat.length);
 for(let k=0;k<SETS;k++)out.push({grp:'Ôn: '+ten,n:'Bộ '+(k+1),items:mix(flat.splice(0,N)).map(it=>OKT(it)?it:{...it,nx:1})});left.push(flat.filter(OKT))}
for(let k=0;k<TESTS;k++)out.push({grp:'Đề tổng hợp 11 chủ điểm',n:'Đề '+(k+1),test:1,items:mix(left.flatMap(f=>f.splice(0,PER)))});
fs.writeFileSync(d+'review/pool.js','/* Sinh bằng tools/nen_tang/review_pool.js – đừng sửa tay */\nwindow.GN_POOL='+JSON.stringify(out.map(s=>({...s,lab:1,cards:null,e:s.grp})))+';\n');
console.log(out.length,'bộ',out.reduce((a,s)=>a+s.items.length,0),'câu');await b.close()})();
