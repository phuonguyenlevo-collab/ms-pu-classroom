/* Gom từ vựng có sẵn trong MỌI bài → giao/tu.js (window.GIAO_TU) cho trang giao bài, trả bài. Chạy lại mỗi khi có bài mới: node tools/giao/tu.js
   Bài Starters, Movers, Tiếng Anh 6 tập 2, Unit 7 đọc theo mẫu riêng (có hình); mọi bài khác trong lessons.js do quet.js tự dò, nên bài mới không phải khai báo gì.
   Bài không có bảng từ kèm phiên âm thì soạn tay ở tu_them.js. */
const fs=require('fs'),vm=require('vm'),path=require('path'),quet=require('./quet.js'),THEM=require('./tu_them.js');const R=path.join(__dirname,'../..')+'/',ex=f=>fs.existsSync(R+f);
const key=t=>String(t).replace(/<[^>]+>/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim(),djb=k=>{let h=5381;for(const c of k)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)},hsh=t=>djb(key(t)),cong=t=>{let h=5381;for(const c of key(t))h=((h<<5)+h+c.charCodeAt(0))>>>0;return h.toString(36)},hx=t=>djb(t.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']+/g,' ').trim());
/* mp3 nằm trên kho R2 nên không dò file được: dò theo danh sách mã audio.js / list.js */
const DS={},ma=f=>DS[f]||(DS[f]=new Set(f&&ex(f)?fs.readFileSync(R+f,'utf8').match(/[a-z0-9]{4,8}(?=["'])/g)||[]:[]));
const CHUNG=new Set();for(const d of fs.readdirSync(R+'voice'))if(d!=='chung'&&ex(`voice/${d}/list.js`)){const c={window:{}};vm.runInNewContext(fs.readFileSync(R+`voice/${d}/list.js`,'utf8'),c);const r=new Set(c.window.PU_VOICE_RIENG||(c.window.PU_VOICE||[]));for(const m of c.window.PU_VOICE||[])if(!r.has(m))CHUNG.add(m)}
const load=(f,names)=>{const c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(R+f,'utf8')+(names?`;this.__o={${names}}`:''),c);return names?c.__o:c.window.UNIT};
global.window={};require(R+'lessons.js');const LS=window.PU_LESSONS,les=id=>LS.find(l=>l.id===id)||{};
const out=[],miss=new Set();
/* n = các nhóm từ trong bài [[tên, số từ]…] */
const add=(id,g,t,nh,dir,ds)=>{const n=[],w=[],da=new Set();for(const [ten,rows] of nh){let k=0;for(let [en,ipa,pos,vi,im,say] of rows){
  /* học sinh phải gõ được từ này: "go – went" lấy "go", "wait for + sb" lấy "wait for" */
  if(/ [–≠] |\+/.test(en)){const c=/ [–≠] /,en0=en;en=en.split(c)[0].replace(/ *\+.*$/,'').trim();vi=String(vi).split(c)[0];ipa=/ – /.test(en0)&&!/ – /.test(ipa)?'':String(ipa||'').split(c)[0];if(ipa&&!/.\/$/.test(ipa))ipa+='/';say=en}
  const u=en.toLowerCase();if(!vi||da.has(u))continue;da.add(u);const v=hx(en),L=ma(ds),m=[say||en,en,u,en+'.'].flatMap(x=>[hsh(x),cong(x)]).find(x=>L.has(x)),a=m?dir+m+'.mp3':ma(`voice/${id}/list.js`).has(v)&&!CHUNG.has(v)?`voice/${id}/${v}.mp3`:!CHUNG.has(v)&&ma('voice/giao/list.js').has(v)?`voice/giao/${v}.mp3`:'';if(!a&&!CHUNG.has(v))miss.add(en);w.push([en,ipa||'',pos||'',vi,(im||[]).find(f=>f&&ex(f))||'',a]);k++}if(k)n.push([ten||'',k])}
 if(w.length)out.push({id,g,mon:les(id).mon||'English',t,n,w})};
for(let i=0;i<16;i++){const u='u'+String(i).padStart(2,'0'),d='bai/starters-gr/',U=load(d+u+'/data.js');add('grs-'+u,0,`Starters · ${i?'Unit '+i+' · ':''}${U.title}`,[['',U.W.map(w=>[w[0],w[1],w[2],w[3],[`${d}img/${w[4].split('*')[0]}.svg`]])]],d+'audio/',d+'audio.js')}
for(let i=1;i<10;i++){const u='u0'+i,d='bai/movers-sm/',U=load(d+u+'/data.js');add('sm3-'+u,1,`Movers · Unit ${i} · ${U.title}`,[['',U.W.map(w=>[w[0],w[1],w[2],w[3],[w[4].startsWith('b:')?`${d}${u}/img/${w[4].slice(2)}.jpg`:`${d}img/${w[4].split('*')[0]}.svg`]])]],d+'audio/',d+'audio.js')}
const ten=s=>key(s.t||s.title||s.h||s.name||'').replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').trim();
for(let i=7;i<13;i++){const k=`u${String(i).padStart(2,'0')}`,d=`bai/ta6/${k}/`,o=load(d+'data.js','LESSON,LEARN');add('ta6-'+k,6,o.LESSON.title,o.LEARN.sets.map(s=>[ten(s),s.rows.map(r=>[r.w,r.ipa,r.pos,r.vi,[`${d}img/${r.em}.svg`]])]),d+'audio/',d+'audio.js')}
for(const [id,g] of [['LgEEyZzF4jUeQjjvQD4Gp6',7],['S8ktWAYL2PBzrZAmRQgcWe',8],['mBZx610YdKbJXcb4V0rxbe',9]]){const d=`bai/${id}/`,o=load(d+'data.js','LESSON,LEARN');add(id,g,o.LESSON.title,(o.LEARN.vocab||o.LEARN.groups).map(s=>[ten(s),(s.rows||s.w).map(r=>[r.w,r.ipa,r.pos,r.m,[r.img?d+r.img:'',`${d}img/${r.em}.svg`],r.say])]),d+'audio/',d+'audio.js')}
/* mọi bài còn lại */
const co=new Set(out.map(o=>o.id)),IPA=new Map(fs.readFileSync(R+'ielts/shadow-ipa.js','utf8').split(/\\n|\n/).map(l=>{const k=l.indexOf(' ');return[l.slice(0,k).replace(/^.*[`"']/,''),l.slice(k+1)]}));
const ipa=t=>{const p=t.toLowerCase().split(/[\s-]+/).map(x=>IPA.get(x));return p.every(Boolean)?'/'+p.join(' ')+'/':''};
const HINH={};for(const o of out)for(const w of o.w)if(w[4])(HINH[w[0].toLowerCase()]=HINH[w[0].toLowerCase()]||[]).push(w);
/* mượn hình của bài khác, chỉ khi cùng nghĩa (square: quảng trường, không lấy cho ô vuông) */
const hinh=(w,v)=>{const x=(HINH[w.toLowerCase()]||[]).find(h=>h[3].toLowerCase()===v.toLowerCase());return x?[x[4]]:[]};
for(const l of LS){if(l.an||co.has(l.id)||!l.path||/^(grs|sw)-|^ta6-(game|quest)/.test(l.id)||(l.g===100&&l.id.startsWith('gn-')))continue;
 const p=l.path.replace(/index\.html$/,''),d=p.endsWith('/')?p:'',F=d?fs.readdirSync(R+d).filter(f=>/\.(js|html|json)$/.test(f)&&!/^(audio|three|art|app)/.test(f)).map(f=>R+d+f):[R+p];
 let N=THEM[l.id]?THEM[l.id].map(([h,t])=>({h,w:t.trim().split('\n').map(x=>{const [w,pos,vi]=x.split('|').map(y=>y.trim());return[w,x.split('|')[3]||'-',pos,vi]})})):quet(F).map(x=>x);
 /* gộp nhóm trùng tên; nhóm không tên nằm lẫn trong bài có chia nhóm là từ phụ */
 if(N.length>20)for(const x of N)x.h=x.h&&x.w.length<=6?'Word form':'Từ vựng';
 const M=new Map();for(const x of N)M.set(x.h,(M.get(x.h)||[]).concat(x.w));const G=[...M].sort((a,b)=>!a[0]-!b[0]).map(([h,w])=>[h||(M.size>1?'Từ khác trong bài':''),w.map(r=>[r[0],r[1]==='-'?'':r[1],r[2].toLowerCase(),r[3],hinh(r[0],r[3])])]);
 add(l.id,l.g,l.ten,G,d+'audio/',d?d+'audio.js':'')}
/* phiên âm còn thiếu: lấy giọng Anh ở bài khác trước, không có mới tra shadow-ipa */
const UK={};for(const o of out)for(const w of o.w)if(w[1])UK[w[0].toLowerCase()]=UK[w[0].toLowerCase()]||w[1];
for(const o of out)for(const w of o.w)if(!w[1]||THEM.IPA[w[0].toLowerCase()]&&THEM[o.id]){const t=w[0].toLowerCase();if(THEM.IPA[t]){w[1]=THEM.IPA[t];continue}const p=t.split(' ').map(x=>UK[x]);w[1]=UK[t]||(p.every(Boolean)?'/'+p.map(x=>x.replace(/\//g,'')).join(' ')+'/':'')||ipa(w[0])}
const tt=o=>les(o.id).tt||0;out.sort((a,b)=>a.g-b.g||tt(a)-tt(b));
fs.writeFileSync(R+'giao/tu.js','/* sinh bằng tools/giao/tu.js, đừng sửa tay. w = [từ, IPA, loại, nghĩa, hình, mp3], n = nhóm [tên, số từ] */\nwindow.GIAO_TU=[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n];\n');
if(process.argv[2]!=='-q')console.log(out.map(x=>`${x.g} ${x.mon} ${x.t}: ${x.w.length} từ, ${x.n.length} nhóm, hình ${x.w.filter(w=>w[4]).length}, mp3 riêng ${x.w.filter(w=>w[5]).length}, thiếu IPA ${x.w.filter(w=>!w[1]).length}`).join('\n'));
console.log('chưa có mp3 (đọc giọng máy):',miss.size);fs.writeFileSync('/tmp/thieu.txt',[...miss].join('\n'));
const cr=LS.filter(l=>!l.an&&!out.some(o=>o.id===l.id)&&!/^(sw|grs|gn)-|^ta6-(game|quest)/.test(l.id));console.log('bài không có bảng từ:',cr.map(l=>l.ten).join(' · '));
