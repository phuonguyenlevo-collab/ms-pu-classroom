// Sinh danh sách order "đồ chứa" + câu phụ bếp + câu pha chế cho game Nhà hàng bản 3 (dùng chung Starters/Movers)
// node tools/starters_world/resto_build.js starters|movers  → bai/<cấp>-world/resto.js + /tmp/resto_<cấp>.json (câu cần thu âm)
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const LV=process.argv[2]||'starters';const OUT=`${ROOT}/bai/${LV}-world`;
const R=require(ROOT+'/bai/starters-world/resto-data.js');
global.window={};eval(fs.readFileSync(OUT+'/units.js','utf8'));const UNITS=window.SW_UNITS,ITEMS=window.SW_ITEMS;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pk=a=>a[Math.floor(rnd()*a.length)];
const FOOD=Object.entries(ITEMS).filter(([w,m])=>['fruit','veg','food','drink'].includes(m.k)&&R.opts(w));
const ph=([w,c,n])=>R.phrase(w,ITEMS[w],c,n);
const CORD=[];const key=new Set();const add=o=>{const s=R.ORDER(o.map(ph));if(key.has(s))return;key.add(s);CORD.push(o)};
const mine=w=>LV==='starters'||UNITS.some(U=>U.W.some(x=>x[0]===w)); // Movers: chỉ thêm món của Movers (món Starters dùng lại bên dưới)
// 1 món: mọi đồ chứa × 1/2 phần
FOOD.filter(([w])=>mine(w)).forEach(([w])=>R.opts(w).forEach(c=>[1,2].forEach(n=>add([[w,c,n]]))));
// 2 món cùng unit (tối đa 14 cặp/unit) + món ăn & đồ uống
const drinks=FOOD.filter(([w,m])=>m.k==='drink').map(x=>x[0]);
UNITS.forEach(U=>{const fs=FOOD.filter(([w,m])=>m.k!=='drink'&&U.W.some(x=>x[0]===w)).map(x=>x[0]);const pairs=[];
  for(let i=0;i<fs.length;i++)for(let j=i+1;j<fs.length;j++)pairs.push([fs[i],fs[j]]);
  pairs.sort(()=>rnd()-.5).slice(0,14).forEach(([a,b])=>add([[a,pk(R.opts(a)),rnd()<.4?2:1],[b,pk(R.opts(b)),rnd()<.3?2:1]]));
  fs.forEach(a=>{const ds=drinks.slice().sort(()=>rnd()-.5).slice(0,2);ds.forEach(d=>add([[a,pk(R.opts(a)),rnd()<.35?2:1],[d,pk(R.opts(d)),1]]))})});
let all=CORD.slice();
if(LV!=='starters'){global.window={};eval(fs.readFileSync(ROOT+'/bai/starters-world/resto.js','utf8'));window.SW_CORD.forEach(o=>{const s=R.ORDER(o.map(([w,c,n])=>R.phrase(w,ITEMS[w],c,n)));if(!key.has(s)){key.add(s);all.push(o)}})}
fs.writeFileSync(OUT+'/resto.js','/* sinh tự động bởi tools/starters_world/resto_build.js – order đồ chứa cho game Nhà hàng */\nwindow.SW_CORD='+JSON.stringify(all)+';\n');
const S=new Set(CORD.map(o=>R.ORDER(o.map(ph))));
if(LV==='starters'){R.chefAll().forEach(ix=>S.add(R.need(ix.map(i=>R.TOOLS[i]))));R.barAll().forEach(([b,a])=>S.add(R.drink(b,a)));
  R.TOOLS.forEach(t=>S.add(t.t));R.BASE.forEach(b=>S.add(b.t));['bottle','cup','glass','plate','bowl','slice','teaspoon of sugar','spoon of honey','slice of lemon','ice cube'].forEach(x=>S.add(x));
  Object.values(require(ROOT+'/bai/starters-world/lines.js')).forEach(x=>S.add(x))}
fs.writeFileSync(`/tmp/resto_${LV}.json`,JSON.stringify([...S]));
console.log(LV,'orders',all.length,'new speech',S.size);
