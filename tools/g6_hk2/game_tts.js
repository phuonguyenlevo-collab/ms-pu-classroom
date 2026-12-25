/* Thu giọng còn thiếu cho game Robo Rescue: node game_tts.js && python3 ../giong/gen.py /tmp/ta6-game-jobs.json 0 1 (rồi chạy lại với "list" để ghi audio.js)
   Hầu hết câu dùng lại mp3 của 6 unit + Starters World; chỉ câu chưa có mới thu vào bai/ta6/game/audio */
const fs=require('fs'),path=require('path');const B=path.resolve(__dirname,'../../bai')+'/',A=B+'ta6/game/audio/';global.window={};require(B+'ta6/game/data.js');global.G6=window.G6;
const cfg=fs.readFileSync(B+'ta6/game/cfg.js','utf8').split('\n').find(l=>l.startsWith('window.G6N='));new Function('window',cfg)(window);
const hs=t=>{let h=5381;for(const c of t)h=(((h*33)>>>0)^c.codePointAt(0))>>>0;return h.toString(36)};
const H=new Set();for(let u=7;u<13;u++){new Function('window',fs.readFileSync(`${B}ta6/u${String(u).padStart(2,'0')}/audio.js`,'utf8'))(window);window.T_AUDIO.forEach(h=>H.add(h))}
new Function('window',fs.readFileSync(B+'starters-world/audio.js','utf8'))(window);for(const v in window.SW_AUDIO)window.SW_AUDIO[v].forEach(h=>H.add(h));
const need=new Map(),a=t=>{t=t.replace(/’/g,"'");const h=hs(t);if(!H.has(h))need.set(h,t.replace(/[“”]/g,'').replace(/(^| )– ?/g,' ').trim())};
for(const n in G6){const d=G6[n];d.W.forEach(w=>{a(w.w);a(w.cl.replace('___',w.w))});d.B.forEach(b=>a(b[0]));d.F.forEach(f=>{a(f.r);f.w.forEach(x=>a(x[0]));f.q.forEach(q=>a(q[0].replace('___',q[1])))});d.G.forEach(g=>g.o.includes('∅')||a(g.q.replace('___',g.o[0])))}
Object.values(window.G6N).forEach(a);fs.mkdirSync(A,{recursive:true});
if(process.argv[2]==='list'){fs.readdirSync(A).forEach(f=>{if(f.endsWith('.new'))fs.renameSync(A+f,A+f.slice(0,-4))});const L=fs.readdirSync(A).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4));fs.writeFileSync(B+'ta6/game/audio.js','window.T_AUDIO='+JSON.stringify(L)+';\n');console.log('có',L.length,'thiếu',[...need].filter(([h])=>!L.includes(h)).length)}
else{const J=[...need].filter(([h])=>!fs.existsSync(A+h+'.mp3')).map(([h,t])=>[A+h+'.mp3',t,'hb'[parseInt(h,36)%2]]);fs.writeFileSync('/tmp/ta6-game-jobs.json',JSON.stringify(J));console.log('cần thu',J.length)}
