/* Gom mọi câu cần thu của góc collocation: node tools/collo/speech.js > /tmp/collo.json  → [[mã, câu, giọng h|b, tốc độ, có miệng?, [[câu nhỏ, cảm xúc]]]] */
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../../ielts/collo');global.window={};
const K=require(path.join(D,'key.js'));for(const f of fs.readdirSync(D))if(/^u\d\d\.js$/.test(f))require(path.join(D,f));
const M=new Map(),put=(t,v,s,e,em)=>{t=K.clean(t);const h=K.id(t,v);if(!M.has(h))M.set(h,[h,t,v||K.voice(t),s,e?1:0,...(em?[K.sents(t).map((x,i)=>[x,em.split(' ')[i]])]:[])])};
for(const U of Object.values(window.CU)){
  U.talk.forEach(T=>T.l.forEach(l=>put(l.x,l.s?'b':'h',l.sp||1,1,l.em)));
  U.c.forEach(c=>{put(c.w,'',.85);c.ex.forEach(e=>put(e[0],'',.94));put(c.g[0],'',.94);c.tr.forEach(t=>put(K.model(t[1][0]),'',.94))});
  U.skim.forEach(s=>put(s[0],'',.88));U.mc.forEach(q=>put(K.fill(q),'',.94));U.fix.forEach(q=>put(K.fixed(q),'',.94));U.say.forEach(q=>put(q.o[0],'',.98));K.sents(U.story.x).forEach(s=>put(s,'h',.93))}
console.log(JSON.stringify([...M.values()]));
