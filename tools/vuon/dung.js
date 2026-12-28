/* Dựng ảnh nền: node dung.js [vườn...]  → img/<vườn>-<lớp>.webp (nền trong suốt). Cần playwright + python3 Pillow */
const {chromium}=require('playwright'),{execFileSync}=require('child_process');
(async()=>{const ids=process.argv.slice(2);const b=await chromium.launch();const J=(ids.length?ids:['rau','thu','tao','cam']).flatMap(i=>['bg','mid','fg','hold'].map(l=>[i,l]));
 const lam=async()=>{for(let j;j=J.shift();){const[i,l]=j,w=l==='hold'?820:1600;const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:1.5});p.on('pageerror',e=>console.log(i,l,e.message));await p.setContent('<body style="margin:0;background:transparent"></body>');for(const f of['ve.js','canh.js'])await p.addScriptTag({path:__dirname+'/'+f});
  const bad=await p.evaluate(([i,l])=>{const s=CANH.ve(i,l);document.body.innerHTML=s;return (s.match(/undefined|NaN/g)||[]).length},[i,l]);if(bad)console.log(i,l,'LỖI',bad);const f=`/tmp/lop-${i}-${l}.png`;await p.screenshot({path:f,omitBackground:true});await p.close();
  execFileSync('python3',['-c','import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=80,method=4)',f,`${__dirname}/../../vuon/img/${i}-${l}.webp`])}};
 await Promise.all([lam(),lam(),lam()]);await b.close()})()
