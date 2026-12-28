/* Đi hết các bài trong lessons.js, tìm thanh chuyển phần → giao/phan.js (window.GIAO_PHAN) để cô giao đúng 1 phần.
   Chạy: python3 -m http.server 8765 (ở gốc repo) rồi  node tools/giao/phan.js [mã bài…]   (không ghi mã = tất cả) */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');global.window={};const ROOT=path.join(__dirname,'../..'),OUT=ROOT+'/giao/phan.js';
eval(fs.readFileSync(ROOT+'/lessons.js','utf8'));if(fs.existsSync(OUT))eval(fs.readFileSync(OUT,'utf8'));
const only=process.argv.slice(2),out=window.GIAO_PHAN||{},q=window.PU_LESSONS.filter(l=>!l.an&&!/^sw-|game|quest/.test(l.id)&&(!only.length||only.includes(l.id)));
const L1=['.secs','#tabs','#nav','nav.tabs','.tabs','.nav'],L2=['.subs','#sub'];
const scan=(sels,min)=>{for(const s of sels){const c=document.querySelector(s);if(!c||c.closest('[class*=pu-]')||!c.offsetHeight)continue;const b=[...c.querySelectorAll('button')].filter(x=>x.offsetHeight);if(b.length<min)continue;
  const A=['tab','sec','view','v','s'].find(a=>b.filter(x=>x.dataset[a]!=null).length>=min&&new Set(b.map(x=>x.dataset[a])).size===b.length);
  return {s,a:A||'',n:b.map((x,i)=>{const k=x.cloneNode(true);k.querySelectorAll('i,small').forEach(e=>e.remove());let t=k.textContent.replace(/\s+/g,' ').trim(),o;do{o=t;t=t.replace(/[\s·]*(🎤|⭐)?\s*\d+\s*\/\s*\d+\s*$/u,'')}while(o!==t);return [A?x.dataset[A]:[...c.querySelectorAll('button')].indexOf(x),t.slice(0,60)]})}}return null};
const BO=/🔑|🏠|\bkey\s*$|đáp án|bảng điểm|^start$|đồng hồ|^điểm$|^điểm thi đua$|^⏱|^🏆|chọn sheet|^lớp$|👩‍🏫|cài đặt|^bắt đầu$/iu;
(async()=>{const b=await chromium.launch();await Promise.all([0,1,2,3].map(async()=>{const c=await b.newContext({viewport:{width:1200,height:800}});await c.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await c.addInitScript(()=>{localStorage.setItem('pu-yle-ok','1');sessionStorage.setItem('pu-session',JSON.stringify({mode:'solo',name:'Test',roster:['Test'],cls:'Test'}))});
 while(q.length){const l=q.shift(),p=await c.newPage();p.setDefaultTimeout(4000);try{await p.goto('http://localhost:8765/'+(l.path||`bai/${l.id}.html`),{waitUntil:'domcontentloaded'});
  const k=await p.waitForSelector('.pu-cont',{timeout:4000}).catch(()=>null);if(k)await k.evaluate(e=>e.click());await p.waitForTimeout(700);
  const url=p.url(),click=(r,key)=>p.evaluate(([r,key])=>{const c=document.querySelector(r.s);(r.a?[...c.querySelectorAll('button')].find(x=>x.dataset[r.a]===key):c.querySelectorAll('button')[key]).click()},[r,key]);
  /* hai khung có bản đồ riêng: giao theo buổi (ta6) và theo chặng / bộ luyện (Ngữ pháp nền tảng); mỗi phần = các nút bấm lần lượt */
  if(/^ta6-u/.test(l.id)){const n=await p.evaluate(()=>DAYS.map((d,i)=>`Buổi ${i+1} · ${d.t}`));out[l.id]={h:'#tabs,[data-view=home],[data-x2=nav],[data-x2=day],#nav',p:n.map((t,i)=>[t,['#tabs [data-view=home]',`.tvb[data-i="${i}"]`,'.stops .stop']])};continue}
  if(/^gn-/.test(l.id)){const lay=(m,sel)=>p.evaluate(([m,sel])=>{document.querySelector(`[data-nav=${m}]`).click();return[...document.querySelectorAll(sel)].map(b=>[b.dataset.go,m==='lab'?b.closest('section').querySelector('h3').firstChild.textContent.trim()+' · '+b.querySelector('b').textContent:`Chặng ${+b.dataset.go+1} · ${b.childNodes[1].textContent}`])},[m,sel]);
   const P=[];for(const [m,sel] of [['map','.mlist [data-go]'],['lab','.lb [data-go]']])for(const [i,t] of await lay(m,sel))P.push([t,[`[data-nav=${m}]`,`[data-go="${i}"]`]]);out[l.id]={h:'[data-nav],[data-go]',p:P};continue}
  const one=await p.evaluate(`(${scan})(${JSON.stringify(L1)},3)`);if(!one){delete out[l.id];continue}
  const R={s:one.s,a:one.a,p:[]};for(const [key,t] of one.n){if(!t||BO.test(t))continue;await click(one,key);await p.waitForTimeout(60);if(p.url().split('#')[0]!==url.split('#')[0])throw Error('nhảy trang');
   const two=await p.evaluate(`(${scan})(${JSON.stringify(L2)},2)`);/* thanh thứ hai chỉ toàn số (ta6: số chặng) thì không chia nhỏ nữa */
   const hai=two&&two.n.filter(x=>/\p{L}{3}/u.test(x[1]));if(hai&&hai.length>1){R.s2=two.s;R.a2=two.a;for(const [k2,t2] of hai)if(!BO.test(t2))R.p.push([t+' › '+t2,key,k2])}else if(/\p{L}{2}/u.test(t))R.p.push([t,key])}
  if(R.p.length>1)out[l.id]=R;else delete out[l.id]}catch(e){console.log('!',l.id,l.ten,e.message.split('\n')[0])}finally{await p.close()}}}));await b.close();
 fs.writeFileSync(OUT,'/* sinh bằng tools/giao/phan.js: các phần giao riêng được của từng bài */\nwindow.GIAO_PHAN={\n'+Object.keys(out).map(k=>JSON.stringify(k)+':'+JSON.stringify(out[k])).join(',\n')+'\n};\n');
 console.log(Object.keys(out).length,'bài chia phần')})();
