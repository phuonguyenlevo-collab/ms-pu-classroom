// node tools/nen_tang/speech.js <thư mục bài> → speech.json [[mã, câu], …] + soát lỗi nội dung
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),{execSync}=require('child_process');
(async()=>{const root=path.resolve(__dirname,'../..'),les=process.argv[2];const b=await chromium.launch(),p=await b.newPage();
await p.setContent('<div id="app"></div>');await p.evaluate(()=>{window.PU={sfx(){},roster:[]};window.PU_CLASS='t'}).catch(()=>{});
await p.addScriptTag({path:`${root}/bai/nen-tang/${les}/data.js`});if(fs.existsSync(`${root}/bai/nen-tang/${les}/pool.js`))await p.addScriptTag({path:`${root}/bai/nen-tang/${les}/pool.js`});if(fs.existsSync(`${root}/bai/nen-tang/${les}/practice.js`))await p.addScriptTag({path:`${root}/bai/nen-tang/${les}/practice.js`});await p.addScriptTag({content:fs.readFileSync(`${root}/bai/nen-tang/core.js`,'utf8').replace("new URL('../audio/',location.href).href","''")});
const r=await p.evaluate(()=>{const g=__gn,e=[],pos=[0,0,0,0],two=[0,0];g.ST.forEach((s,si)=>{if(s.bank&&g.derange(s).some((x,k)=>x===k))e.push(si+1+' khung từ trùng thứ tự');s.items.forEach((it,i)=>{const w=`${si+1}.${i+1}`;if(it.t==='mc'){it.o.forEach((o,k)=>{if(!g.mnk(it,k))e.push(w+' thiếu nghĩa: '+o)});if(it.o.length!==4||new Set(it.o).size!==4)e.push(w+' cần 4 đáp án khác nhau')}
 if(it.t==='mc')pos[g.order(si,i).indexOf(0)]++;if(it.t==='two')two[g.order(si,i).indexOf(0)]++;
 if(it.t==='ty'||it.t==='wr')it.a.forEach(a=>{if(!g.grade(it,{sel:a}))e.push(w+' tự chấm sai '+a)});
 if(it.t==='or'){const n=it.s.slice(0,-1).split(' ').length;if(!g.grade(it,{tok:[...Array(n).keys()]}))e.push(w+' order')}
 if(it.t==='fx'){const k=g.fxi(it);if(k<0||!g.grade(it,{at:k,sel:it.a[0]}))e.push(w+' fix')}
 if(it.t!=='ma'&&!it.g)e.push(w+' thiếu giải thích')})});return{sp:__speech(),e,pos,two,full:g.ST.map((s,i)=>s.items.map((it,k)=>`${i+1}.${k+1} [${it.t}] ${g.full(it)} | ${it.v||''}`)).flat()}});
fs.writeFileSync(process.argv[3]||'/tmp/speech.json',JSON.stringify(r.sp));console.log('ABCD',r.pos,'2 lựa chọn',r.two,'câu đọc',r.sp.length,'LỖI:',r.e);if(process.argv[4])console.log(r.full.join('\n'));await b.close()})();
