// Danh sách mẹ nhờ mua (1 câu liền, nhiều chủ đề) cho game Siêu thị bản 2
// node tools/starters_world/market_build.js starters|movers → bai/<cấp>-world/market.js (window.SW_MLIST) + /tmp/market_<cấp>.json
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const LV=process.argv[2]||'starters';const OUT=`${ROOT}/bai/${LV}-world`;
global.window={};eval(fs.readFileSync(OUT+'/units.js','utf8'));const UNITS=window.SW_UNITS,ITEMS=window.SW_ITEMS;
const K=['fruit','veg','food','drink','clothes','toy','school','home'];const SEC=k=>({fruit:'f',veg:'f',food:'b',drink:'d',clothes:'c',toy:'t',school:'s',home:'t'})[k];
let seed=LV==='starters'?11:23;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pk=a=>a[Math.floor(rnd()*a.length)];
const ALL=Object.keys(ITEMS).filter(w=>K.includes(ITEMS[w].k));
const ask=ph=>`Can you buy ${ph.length===3?ph[0]+', '+ph[1]+' and '+ph[2]:ph[0]+' and '+ph[1]} please?`;
const qf=(w,n)=>ITEMS[w].q[Math.min(n,ITEMS[w].q.length)-1];
const LIST=[];const seen=new Set();
UNITS.forEach(U=>{const mine=U.W.map(x=>x[0]).filter(w=>ALL.includes(w));
  for(let t=0,made=0;t<200&&made<(mine.length?22:8);t++){const n=rnd()<.5?2:3;const pick=[];
    if(mine.length)pick.push(pk(mine));if(mine.length>1&&n===3&&rnd()<.5)pick.push(pk(mine));
    while(pick.length<n)pick.push(pk(ALL));
    const ws=[...new Set(pick)];if(ws.length<n)continue;
    const secs=new Set(ws.map(w=>SEC(ITEMS[w].k)));if(secs.size<2)continue;
    if(!ws.some(w=>!['fruit','veg','food','drink'].includes(ITEMS[w].k)))continue;
    const o=ws.map(w=>[w,ITEMS[w].q.length>1&&rnd()<.45?2:1]);const s=ask(o.map(([w,q])=>qf(w,q)));
    if(seen.has(s))continue;seen.add(s);LIST.push(o);made++}});
fs.writeFileSync(OUT+'/market.js','/* sinh tự động bởi tools/starters_world/market_build.js – mẹ nhờ mua (1 câu liền) */\nwindow.SW_MLIST='+JSON.stringify(LIST)+';\n');
const S=new Set(LIST.map(o=>ask(o.map(([w,q])=>qf(w,q)))));
fs.writeFileSync(`/tmp/market_${LV}.json`,JSON.stringify([...S]));
console.log(LV,'lists',LIST.length);
