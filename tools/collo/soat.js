/* Soát nội dung uNN.js trước khi thu giọng: node tools/collo/soat.js [số unit …]  (không in gì ngoài "ổn" là được) */
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../../ielts/collo');global.window={};
const K=require(path.join(D,'key.js'));for(const f of fs.readdirSync(D))if(/^u\d\d\.js$/.test(f))require(path.join(D,f));
const EM=new Set('joy cheer wow ask wh worry sad warm calm tease'.split(' ')),st=fs.readFileSync(D+'/stage.js','utf8'),only=process.argv.slice(2).map(Number);
const pose=new Set([...st.match(/const POSE=\{[\s\S]*?\n\s*wave[\s\S]*?\};/)[0].matchAll(/(\w+):\[\[/g)].map(m=>m[1]).concat('talk'));
for(const n in window.CU){if(only.length&&!only.includes(+n))continue;const U=window.CU[n];let bad=0;const e=(...a)=>{bad++;console.log('U'+n,...a)};
 const low=t=>K.clean(t).toLowerCase(),R=U.c.map(c=>new RegExp(c.rx,'i')),hit=(k,t)=>!!R[k]&&R[k].test(low(t));
 if(U.c.length!==16)e('số cụm',U.c.length);if([...new Set(U.sets.flatMap(s=>s.c))].length!==16)e('sets thiếu cụm');
 for(const key of ['vi','w'])if(new Set(U.c.map(c=>c[key])).size!==16)e('trùng',key);
 U.c.forEach((c,k)=>{if(!fs.existsSync(`${D}/img/${c.e}.webp`))e('thiếu hình',c.e);if(c.ex.length!==4||c.tr.length!==2)e('thiếu câu',c.w);
  [...c.ex.map(x=>x[0]),c.g[0]].forEach(t=>hit(k,t)||e('ví dụ không khớp rx',c.w,'|',t));if(!/\{.+\}/.test(c.g[0]))e('g thiếu {}',c.w);if(!hit(k,c.no[1]))e('no[1]',c.w);if(c.no[0]===c.no[1])e('no',c.w);
  const g=/\{(.+?)\}/.exec(c.g[0]);if(g&&!hit(k,K.clean(c.g[0])))e('g',c.w);
  c.tr.forEach(t=>t[1].forEach(p=>{const X=K.expand(p);if(X.length>=4000)e('quá nhiều cách viết',c.w);X.forEach(x=>/[{}\[\]|]|\s\s/.test(x)&&e('mẫu hỏng',x))}))});
 U.talk.forEach((T,i)=>{if(!new RegExp('\\n '+T.set+'\\(S,p\\)').test(st))e('chưa có cảnh',T.set);const cams=(st.split(new RegExp('\\n '+T.set+'\\(S,p\\)'))[1]||'').split(/\n \w+\(S,p\)/)[0].match(/S\.cams\(\{(.+?)\}\)/);T.l.forEach((l,j)=>{const s=K.sents(l.x),m=(l.em||'').split(' ');if(s.length!==m.length||m.some(x=>!EM.has(x)))e('cảm xúc lệch',i+1,j+1,s.length,l.em,l.x);
   const q=/\{(.+?)\}/.exec(l.x);if(!!q!==(l.k!=null))e('k/{}',l.x);if(q&&!hit(l.k,l.x))e('thoại không khớp',l.x);for(const p of [l.pose,l.to])if(p&&!pose.has(p))e('dáng',p);if(l.cam&&cams&&!new RegExp('\\b'+l.cam+':').test(cams[1]))e('góc máy',T.set,l.cam)})});
 const used=new Set(U.talk.flatMap(T=>T.l.map(l=>l.k)));U.c.forEach((c,k)=>used.has(k)||e('cụm chưa có trong hội thoại',c.w));
 if(U.mc.length!==8||U.fix.length!==8||U.say.length!==6)e('số câu',U.mc.length,U.fix.length,U.say.length);
 [...U.mc,...U.say].forEach(q=>{if(q.o.length!==4||q.m.length!==4||new Set(q.o).size!==4)e('4 đáp án',q.q)});
 U.mc.forEach(q=>hit(q.k,K.fill(q))||e('mc không khớp',K.fill(q)));U.say.forEach(q=>hit(q.k,q.o[0])||console.log('  (xem lại) say',q.o[0]));
 U.fix.forEach(q=>{const c=q.q.split(' ').filter(w=>w.replace(/[.,?!]/g,'')===q.w).length;if(c!==1)e('từ sai xuất hiện',c,q.q);if(!hit(q.k,K.fixed(q)))e('fix không khớp',K.fixed(q))});
 const S=[...U.story.x.matchAll(/\{(\d+)\|(.+?)\}/g)];if(S.length<8||S.length>10)e('story',S.length);S.forEach(m=>hit(+m[1],m[2])||e('story',m[2]));
 console.log('U'+n,bad?bad+' chỗ':'ổn',U.c.filter(c=>c.core).length+' cụm ⭐')}
