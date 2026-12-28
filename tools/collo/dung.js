/* Dựng ielts/collo/uNN.js từ tools/collo/src/uNN.txt (từ Unit 6): node tools/collo/dung.js 6 7 …   Ngăn cột bằng ~ , mỗi dòng 1 mục:
   U n~tên~giới thiệu            S tên nhóm~mô tả (4 dòng, mỗi nhóm 4 cụm theo thứ tự)      K cụm~nghĩa (6 dòng xem lướt)
   C cụm~IPA~nghĩa~hình(tên Fluent Emoji)~1|(trống)=⭐~mẫu~cách dùng~điểm đặc biệt~sai~đúng~phát âm~regex (tự thêm \b hai đầu)
   E en~vi (4)   T vi~mẫu 1~mẫu 2… (2)   G en có {cụm}~vi
   D cảnh~tên~mô tả   rồi H/Z cảm xúc~câu có {cụm}~nghĩa~(tuỳ chọn) pose=…,cam=…,face=…,fx=…,toface=…
   M câu có ___~đúng/sai/sai/sai~nghĩa/…~giải thích   F câu~chữ sai~chữ đúng,…~giải thích   Y tình huống~4 câu cách bằng " / "~4 nghĩa cách bằng " / "~giải thích
   V tên~tên Việt~truyện có {cụm}~bản dịch.   Số thứ tự cụm (k), nét mặt, dáng, góc máy: máy tự gán. */
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../../ielts/collo');global.window={};
const K=require(D+'/key.js'),img=[];let loi=0;
for(const n of process.argv.slice(2).map(Number)){const nn=String(n).padStart(2,'0'),U={n,title:'',vi:'',sets:[],skim:[],c:[],talk:[],mc:[],fix:[],say:[],story:null};let c,t,ln=0;
  const bad=m=>{loi++;console.log(`U${n} dòng ${ln}: ${m}`)};
  const L=fs.readFileSync(`${__dirname}/src/u${nn}.txt`,'utf8').split('\n').map((s,i)=>[i+1,s.trim()]).filter(x=>x[1]&&!x[1].startsWith('//')).map(([i,s])=>[i,s[0],s.slice(2).split('~').map(x=>x.trim())]);
  const fx=x=>x.replace(/'/g,'’'),R=[];
  for(const [i,k,a] of L){ln=i;
    if(k==='U'){U.title=a[1];U.vi=a[2]}else if(k==='S'){const j=U.sets.length*4;U.sets.push({t:a[0],d:a[1],c:[j,j+1,j+2,j+3]})}else if(k==='K')U.skim.push([fx(a[0]),a[1]]);
    else if(k==='C'){if(a.length!==12)bad('C có '+a.length+' cột');const e=a[3].replace(/[^a-z]/gi,'').toLowerCase();img.push([e,a[3]]);let r;try{r=new RegExp('\\b(?:'+a[11]+')(?![a-z])','i')}catch(x){bad(x.message);r=/$^/}R.push(r);U.c.push(c={w:fx(a[0]),i:a[1],vi:a[2],e,...(a[4]?{core:1}:{}),s:fx(a[5]),how:fx(a[6]),sp:fx(a[7]),no:[fx(a[8]),fx(a[9])],st:fx(a[10]),rx:'\\b(?:'+a[11]+')(?![a-z])',ex:[],tr:[],g:null})}
    else if(k==='E')c.ex.push([fx(a[0]),a[1]]);else if(k==='T')c.tr.push([a[0],a.slice(1)]);else if(k==='G')c.g=[fx(a[0]),a[1]];
    else if(k==='D')U.talk.push(t={set:a[0],t:a[1],d:a[2],l:[]});else if(k==='H'||k==='Z')t.l.push({ln:i,s:k==='Z'?1:0,em:a[0].split(' '),x:fx(a[1]),v:a[2],o:a[3]||''});
    else if(k==='M')U.mc.push({ln:i,q:fx(a[0]),o:a[1].split('/').map(x=>fx(x.trim())),m:a[2].split('/').map(x=>x.trim()),y:a[3]});else if(k==='F')U.fix.push({ln:i,q:fx(a[0]),w:fx(a[1]),r:a[2].split(',').map(x=>x.trim()),y:a[3]});
    else if(k==='Y')U.say.push({ln:i,q:a[0],o:a[1].split(' / ').map(x=>fx(x.trim())),m:a[2].split(' / ').map(x=>x.trim()),y:a[3]});else if(k==='V')U.story={t:fx(a[0]),vi:a[1],x:fx(a[2]),v:a[3]};else bad('không hiểu '+k)}
  const low=s=>K.clean(s).toLowerCase(),find=(s,all)=>{let b=-1,l=0;R.forEach((r,j)=>{const m=r.exec(low(s));if(m&&m[0].length>l){l=m[0].length;b=j}});if(b<0)bad('không khớp cụm nào: '+s);return b};
  U.talk.forEach(T=>{const N=T.l.length;T.l=T.l.map((l,j)=>{ln=l.ln;if((l.x.match(/\{/g)||[]).length>1)bad('mỗi câu thoại chỉ một {cụm}');const q=/\{(.+?)\}/.exec(l.x),ns=K.sents(l.x).length,em=l.em.slice(0,ns);while(em.length<ns)em.push(em[em.length-1]);const e=em[em.length-1],h=[...l.x].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);
    const face=em.includes('wow')?'wow':em.some(x=>/joy|cheer|tease/.test(x))?'joy':em.some(x=>/sad|worry/.test(x))?'sad':'smile',P={joy:['open','cheer','open'],cheer:['cheer','open'],wow:['open','hug','open'],ask:['open','talk'],wh:['think','open'],worry:['hug','open','think'],sad:['hug','open'],warm:['open','talk'],calm:['talk','open','think'],tease:['point','open']}[e]||['talk'];
    const r={s:l.s,x:l.x,em:em.join(' '),v:l.v,...(q?{k:find(q[1])}:{}),pose:P[h%P.length],face};if(j===0||j===N-1)r.cam='wide';else if(h%5<2)r.cam='close';if(j===N-1)r.toface='joy';else if(/cheer|wow/.test(e))r.toface=h%2?'wow':'joy';
    l.o.split(',').filter(Boolean).forEach(o=>{const [a,b]=o.split('=').map(x=>x.trim());r[a]=b});return r})});
  U.mc=U.mc.map(({ln:i,...q})=>{ln=i;return{k:find(K.fill(q)),...q}});U.fix=U.fix.map(({ln:i,...q})=>{ln=i;return{k:find(K.fixed(q)),...q}});U.say=U.say.map(({ln:i,...q})=>{ln=i;return{k:find(q.o[0]),...q}});
  if(U.story)U.story.x=U.story.x.replace(/\{(.+?)\}/g,(m,s)=>`{${find(s)}|${s}}`);
  const J=o=>JSON.stringify(o).replace(/"(\w+)":/g,'$1:');
  fs.writeFileSync(`${D}/u${nn}.js`,`/* Unit ${n} · sinh từ tools/collo/src/u${nn}.txt bằng dung.js, sửa ở file nguồn */\n(window.CU=window.CU||{})[${n}]={n:${n},title:${J(U.title)},vi:${J(U.vi)},\nsets:${J(U.sets)},\nskim:${J(U.skim)},\nc:[\n${U.c.map(J).join(',\n')}],\ntalk:[\n${U.talk.map(J).join(',\n')}],\nmc:${J(U.mc)},\nfix:${J(U.fix)},\nsay:${J(U.say)},\nstory:${J(U.story)}};\n`)}
fs.writeFileSync('/tmp/collo_img.json',JSON.stringify(img.filter(([e])=>!fs.existsSync(`${D}/img/${e}.webp`))));if(loi)process.exitCode=1;
