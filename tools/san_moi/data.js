// Lấy 145 câu của bài Reported Speech → bai/san-moi/data.js + danh sách câu cần thu giọng. Chạy: node tools/san_moi/data.js
const fs=require('fs'),R=__dirname+'/../../bai/',B='79RcdqGEHXhkptVQv2xSvz';
const SECS=new Function('window',fs.readFileSync(R+B+'/data.js','utf8')+';return SECS')({});
const NAME={sL1:'Statements: change the tense',sL2:'Statements: time and place',sL3:'Yes / No questions',sL4:'Wh- questions',sL5:'Commands and requests',sL6:'promise, offer, remind… + to do',sL7:'suggest, admit, deny… + -ing',sL8:'Special cases',sT1:'Quick test: A, B, C, D',sT2:'Mixed challenge'};
const ASK={sL3:'Report this question.',sL4:'Report this question.',sL5:'Report this request.'};
const PRICE={sL1:10,sL2:20,sL3:20,sL4:30,sL5:20,sL6:40,sL7:50,sL8:30,sT1:10,sT2:40};
const plain=t=>t.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(),hsh=t=>{let h=5381;for(const c of t)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const jobs={},say=t=>{const h=hsh(t);if(fs.existsSync(R+B+'/audio/'+h+'.mp3'))return'a'+h;jobs[h]=t;return'v'+h};
const Q=[];SECS.forEach((s,l)=>s.items.forEach(it=>{
 const w=(/<span class="vb">\((.+?)\)<\/span>/.exec(it.q)||[])[1]||'',g=it.g.replace(/\s*·\s*<i>Ghi chú.*$/,'');
 let q=plain(it.q.replace(/<span class="vb">.*?<\/span>/,''));const o={l,n:it.n};
 if(it.type==='mcq'){const[d,r]=q.split(' → ');Object.assign(o,{ask:'Choose the best answer.',q:d,r:r.replace(/_+/,'@@'),o:it.o,a:it.a,m:it.m.map(x=>x.replace(/^[✘✔]\s*/,''))});
  const full=o.r.replace('@@',it.o[it.a]).replace(/\s+([.?])/,'$1');Object.assign(o,{k:[full],sq:say(d),sk:say(full)})}
 else if(q.includes('@@')){const[A,b]=q.split(' → B: ');const full=b.replace('@@',it.a[0]);Object.assign(o,{ask:'B remembers the opposite. Complete the answer.',q:A.replace(/^A: /,''),r:b,k:it.k,sq:say(A.replace(/^A: /,'')),sk:say(full)})}
 else Object.assign(o,{ask:w?'Report it with this verb.':ASK[s.id]||(/\?["”]?( |$)/.test(q)?'Report this question.':'Report this sentence.'),q,k:it.k,sq:say(q.replace(/^([A-Z][^:"]{0,40}): /,'$1 said: ').replace(/^(.{1,40}) to (.{1,30}) said: /,'$1 said to $2: ')),sk:say(it.a[0])},it.lead&&{lead:it.lead.trim()},w&&{w});
 o.g=g;
 // giá ruby = độ khó: theo dạng câu, câu trả lời dài thì thêm, ngắn thì bớt
 const w1=o.k[0].replace(/\[(.+?)( \/ .+?)?\]/g,'$1').split(' ').length;o.p=Math.max(10,Math.min(60,PRICE[s.id]+(w1>=16?20:w1>=12?10:w1<=6?-10:0)));Q.push(o)}));
fs.writeFileSync(R+'san-moi/data.js','/* Câu hỏi Reported Speech cho game – sinh bằng tools/san_moi/data.js, đừng sửa tay */\nwindow.SM_DATA='+JSON.stringify({id:'reported',title:'Reported Speech',back:'../'+B+'/',aud:'../'+B+'/audio/',lv:SECS.map(s=>NAME[s.id]),q:Q}).replace(/\},\{"l"/g,'},\n{"l"')+';\n');
fs.writeFileSync('/tmp/sm-jobs.json',JSON.stringify(Object.entries(jobs)));console.log(Q.length,Object.keys(jobs).length);
