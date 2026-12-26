// Chạy thử pu-kho.js + worker.js với kho giả: node tools/kho_r2/thu.js
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const G=path.resolve(__dirname,'../..'),D='bai/K1bs1bL5dmdGB8aeLbFejv/audio/';
const F=fs.readdirSync(path.join(G,D)).filter(f=>f.endsWith('.mp3')).slice(0,4).map(f=>D+f);
const [CA2,CHIREPO,CHIKHO,MAT]=F; // có cả hai · chỉ repo · chỉ kho · không đâu có
const log=[];let treo=false;
const bk={async head(k){if([CHIREPO,MAT].includes(k)||!fs.existsSync(path.join(G,k)))return null;return{size:fs.statSync(path.join(G,k)).size,httpEtag:'"x"'}},
 async get(k,o){const h=await bk.head(k);if(!h)return null;let b=fs.readFileSync(path.join(G,k));if(o)b=b.subarray(o.range.offset,o.range.offset+o.range.length);return{...h,body:b}}};
(async()=>{
 const src=fs.readFileSync(path.join(__dirname,'worker.js'),'utf8');const W=(await import('data:text/javascript,'+encodeURIComponent(src))).default;
 const kho=http.createServer(async(q,r)=>{log.push('kho '+q.url);if(treo)return;const x=await W.fetch(new Request('http://k'+q.url,{method:q.method,headers:q.headers}),{BUCKET:bk});r.writeHead(x.status,Object.fromEntries(x.headers));r.end(Buffer.from(await x.arrayBuffer()))}).listen(8802);
 const web=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).slice(1);if(/mp3$/.test(p))log.push('repo /'+p);if([CHIKHO,MAT].includes(p)||!fs.existsSync(path.join(G,p))||fs.statSync(path.join(G,p)).isDirectory()){if(p==='t.html'){r.writeHead(200,{'Content-Type':'text/html'});return r.end('<script src="/pu-kho.js"></script><body>')}r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':/html$/.test(p)?'text/html':/js$/.test(p)?'text/javascript':/css$/.test(p)?'text/css':/svg$/.test(p)?'image/svg+xml':/mp3$/.test(p)?'audio/mpeg':'application/octet-stream'});r.end(fs.readFileSync(path.join(G,p)))}).listen(8801);
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let loi=0;
 const ok=(t,c,x)=>{if(!c)loi++;console.log(c?'✓':'✗',t,c?'':JSON.stringify(x))};
 const mk=async on=>{const c=await b.newContext();await c.addInitScript(v=>localStorage.setItem('pu-kho-thu',v),on?'http://localhost:8802/':'off');const p=await c.newPage();await p.goto('http://localhost:8801/t.html');return p};
 const phat=(p,f)=>p.evaluate(f=>new Promise(res=>{const o={err:0};const a=new Audio('/'+f+'?v=2');a.playbackRate=1.25;a.onerror=()=>o.err++;a.onplaying=()=>{o.play=1;o.rate=a.playbackRate;setTimeout(()=>{a.pause();res(o)},50)};a.play().then(()=>o.res=1,e=>{o.rej=e.name;setTimeout(()=>res(o),200)})}),f);
 let p=await mk(0),r=await phat(p,CA2);ok('tắt kho: chỉ dùng repo',r.play&&log.every(l=>l.startsWith('repo')),[r,log]);
 p=await mk(1);log.length=0;r=await phat(p,CA2);ok('có trong kho: lấy từ kho',r.play&&r.rate===1.25&&log.every(l=>l.startsWith('kho')),[r,log]);
 r=await phat(p,CHIREPO);ok('kho thiếu file: về repo, bài không thấy lỗi, giữ tốc độ',r.play&&!r.err&&!r.rej&&r.rate===1.25,r);
 r=await phat(p,CHIKHO);ok('repo đã bỏ file: vẫn phát từ kho',r.play&&!r.err,r);
 r=await phat(p,MAT);ok('không đâu có: báo lỗi để bài đọc giọng máy',!r.play&&r.rej,r);
 r=await p.evaluate(f=>new Promise(res=>{document.body.innerHTML='<audio preload="metadata" src="/'+f+'"></audio>';const a=document.querySelector('audio');a.onloadedmetadata=()=>res(a.duration>0);setTimeout(()=>res(0),4000)}),CHIKHO);ok('thẻ audio trong HTML',r,r);
 r=await p.evaluate(async([a,b])=>[(await fetch('/'+a)).ok,(await fetch('/'+b)).ok],[CHIKHO,CHIREPO]);ok('fetch mp3',r[0]&&r[1],r);
 r=await p.evaluate(async f=>{const x=await fetch('http://localhost:8802/'+f,{headers:{Range:'bytes=0-1'}});return[x.status,x.headers.get('content-range'),(await x.arrayBuffer()).byteLength]},CA2);ok('Range cho iPad',r[0]===206&&r[2]===2,r);
 treo=true;r=await phat(p,CA2.replace('.mp3','.mp3'));ok('kho treo: sau 6 giây về repo',r.play,r);treo=false;
 for(const u of process.argv.slice(2)){const c=await b.newContext();await c.addInitScript(()=>localStorage.setItem('pu-kho-thu','http://localhost:8802/'));const q=await c.newPage();const E=[];q.on('pageerror',e=>E.push(e.message));log.length=0;await q.goto('http://localhost:8801/'+u);await q.waitForTimeout(800);ok('mở '+u,await q.evaluate(()=>!!(window.PU_KHO&&PU_KHO.url&&new Audio(location.origin+'/voice/chung/a.mp3').src.startsWith('http://localhost:8802/voice/')))&&!E.length,E)}
 await b.close();kho.closeAllConnections();web.closeAllConnections();kho.close();web.close();process.exit(loi?1:0)})();
