'use strict';
/* CÂY TỪ VỰNG của từng clip shadowing: từ đã lưu = nụ → ải chép từ (gõ phím / viết bút) → luyện tập → vòng cuối → nở hoa.
   Nạp TRƯỚC script chính của shadow.html, chỉ dùng biến chung ($, S, V, clip, snd, voice…) lúc chạy.
   S.pick = từ đã lưu · S.vg[từ] = 0 nụ, 1 đã chép, 3 nở · S.vw[từ] = số lần sai · S.run = lượt đang học dở. */
let gQuick=false,gPage=0,gPop=null,gOpen='bud';
const gSet=()=>Object.assign({how:matchMedia('(pointer:coarse)').matches?'pen':'type',n:10,batch:5},LS.get('gset',{}));
const inG=v=>v.vi&&!(S.hide&&S.hide[v.w])&&((S.pick&&S.pick[v.w])||v.own);
const gAll=()=>V.filter(inG),gOf1=w=>V.find(v=>v.w===w),stg=v=>(S.vg&&S.vg[v.w])||0;
const gAdd=v=>{S.pick=S.pick||{};S.pick[v.w]=1;if(S.hide)delete S.hide[v.w];save()};
function gDel(v){if(S.pick)delete S.pick[v.w];if(v.own){(S.hide=S.hide||{})[v.w]=1}if(S.vg)delete S.vg[v.w];if(S.run){const at=S.run.ids.indexOf(v.w);if(at>=0&&at<S.run.i)S.run.i--;S.run.ids=S.run.ids.filter(w=>w!==v.w);S.run.q=S.run.q.filter(q=>q.w!==v.w);if(S.run.re===v.w){S.run.re='';S.run.done=0}if(!S.run.ids.length)S.run=null}save()}
/* so chính tả: bỏ hoa thường, dấu câu; sb / sth gõ hay không đều được */
const gRaw=t=>t.toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9]+/g,' ').trim(),gN=t=>gRaw(t.replace(/[’‘]/g,"'").replace(/\b(sb's|sb|sth)\b/gi,' '));
const gSame=(a,b)=>gN(a)===gN(b);

/* ---------- vẽ cây ---------- */
const HUE=[['#ffd23f','#f2a900','#c8161d'],['#ff9db5','#ec5f86','#ffd23f'],['#ffb27a','#f07a3a','#fff3c4'],['#f7f0ff','#c9a7f0','#f2a900'],['#ff7f7f','#d93644','#ffe08a']];
const gRnd=s=>{let x=s*9301+49297;return()=>(x=(x*9301+49297)%233280)/233280};
function flower(k,r){const [a,b,c]=HUE[k%HUE.length];let h='';for(let i=0;i<5;i++)h+='<path transform="rotate('+i*72+')" d="M0 0C'+(-r*.75)+' '+(-r*.35)+' '+(-r*.62)+' '+(-r*1.05)+' 0 '+(-r*.92)+'C'+(r*.62)+' '+(-r*1.05)+' '+(r*.75)+' '+(-r*.35)+' 0 0Z" fill="'+a+'" stroke="'+b+'" stroke-width="1.6"/><path transform="rotate('+i*72+')" d="M0 '+(-r*.2)+'V'+(-r*.58)+'" stroke="'+b+'" stroke-width="1.6" stroke-linecap="round"/>';
  h+='<circle r="'+r*.2+'" fill="'+c+'" stroke="'+b+'"/>';for(let i=0;i<10;i++){const t=i*Math.PI/5+.3,d=r*(i%2?.36:.43);h+='<circle cx="'+(Math.cos(t)*d).toFixed(1)+'" cy="'+(Math.sin(t)*d).toFixed(1)+'" r="2.1" fill="'+(k%5===0?'#c8161d':'#f2a900')+'"/>'}return h}
function bud(k,half){const [a,b]=HUE[k%HUE.length];return half?
  '<path d="M0 14C-20 8 -19 -14 -9 -23C-6 -15 -3 -21 0 -27C3 -21 6 -15 9 -23C19 -14 20 8 0 14Z" fill="'+a+'" stroke="'+b+'" stroke-width="1.8"/><path d="M0 16C-15 13 -17 2 -13 -5C-8 1 -4 3 0 3C4 3 8 1 13 -5C17 2 15 13 0 16Z" fill="#5fa04a" stroke="#2f7a34" stroke-width="1.6"/>':
  '<path d="M0 12C-12 7 -10 -11 0 -20C10 -11 12 7 0 12Z" fill="'+a+'" stroke="'+b+'" stroke-width="1.6"/><path d="M0 14C-14 11 -13 -4 -7 -10C-6 -2 -3 2 0 3C3 2 6 -2 7 -10C13 -4 14 11 0 14Z" fill="#6fae52" stroke="#2f7a34" stroke-width="1.6"/>'}
function wrap2(t,n){if(t.length<=n)return[t];const w=t.split(' ');let a='',i=0;while(i<w.length&&(a+' '+w[i]).trim().length<=Math.max(n*.75,t.length/2+2))a=(a+' '+w[i++]).trim();const b=w.slice(i).join(' ');return b?[a||w[0],a?b:w.slice(1).join(' ')]:[a]}
function tree(L,page,small,fresh){
  const C=small?2:4,R=4,P=C*R,W=small?520:1080,H=small?760:750,cx=W/2,rh=148,it=L.slice(page*P,page*P+P),rd=gRnd(7+page);
  let br='',lv='',fl='';
  const X=small?[120,400]:[125,370,710,955];
  const leaf=(x,y,a,s)=>'<path transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+') rotate('+a.toFixed(0)+') scale('+s.toFixed(2)+')" d="M0 0C6 -13 22 -15 32 -4C22 7 8 9 0 0Z" fill="'+(rd()>.5?'#5fa04a':'#7fb95c')+'" stroke="#2f7a34" stroke-width="1.2"/>';
  for(let r=0;r<R;r++)for(const sd of [0,1]){
    const y=78+r*rh,ty=Math.min(H-90,y+(small?96:104)),pts=(small?[X[sd]]:sd?[X[2],X[3]]:[X[1],X[0]]).map((x,i)=>[x+(rd()-.5)*22,y+(i?14:0)+(r%2?4:-4)*(sd?1:-1)]);
    const e=pts[pts.length-1],m=pts[0],w=10-r*.2;
    br+='<path d="M'+cx+' '+ty+'Q'+((cx+m[0])/2)+' '+(m[1]+52)+' '+m[0]+' '+(m[1]+20)+(small?'':'T'+e[0]+' '+(e[1]+18))+'" fill="none" stroke="#7a4a2b" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+cx+' '+(ty-3)+'Q'+((cx+m[0])/2)+' '+(m[1]+49)+' '+m[0]+' '+(m[1]+18)+'" fill="none" stroke="#a06a42" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>';
    for(let q=0;q<4;q++){const t=.25+q*.2,lx=cx+(m[0]-cx)*t,ly=ty+(m[1]+22-ty)*(1-(1-t)*(1-t))+4;lv+=leaf(lx,ly,(sd?-40:200)+(rd()-.5)*90,.6+rd()*.4)}
    if(!small)for(let q=0;q<2;q++)lv+=leaf(m[0]+(e[0]-m[0])*(.35+q*.3),m[1]+22,(sd?-25:195)+(rd()-.5)*110,.6+rd()*.35);
    pts.forEach((p,i)=>{const col=small?sd:sd?2+i:1-i,k=r*C+col,v=it[k];if(!v)return;
      const s=stg(v),T=wrap2(v.w,17),fs=20,bw=Math.max(...T.map(x=>x.length))*fs*.56+20,bh=T.length*fs*1.2+9,hue=page*P+k;
      fl+='<g class="nd'+(s===3?' bl':'')+(fresh&&fresh.includes(v.w)?' new':'')+'" tabindex="0" role="button" aria-label="'+esc(v.w)+(s===3?', đã nở':', còn là nụ')+'" data-gw="'+esc(v.w)+'" transform="translate('+p[0].toFixed(0)+' '+p[1].toFixed(0)+')"><rect x="-75" y="-44" width="150" height="110" fill="transparent"/><g class="fw">'+(s===3?flower(hue,40):bud(hue,s>0))+'</g><g transform="translate(0 '+(s===3?38:24)+')"><rect x="'+(-bw/2)+'" y="0" width="'+bw+'" height="'+bh+'" rx="9" fill="'+(s===3?'#c8161d':'#fffdf6')+'" stroke="'+(s===3?'#8f0500':'#b99b73')+'" stroke-width="1.6"/>'+T.map((x,j)=>'<text text-anchor="middle" y="'+(fs*1.2*(j+.82)+3)+'" font-size="'+fs+'" font-weight="700" fill="'+(s===3?'#fff6d6':'#5a4636')+'">'+esc(x)+'</text>').join('')+'</g></g>'});
  }
  /* tán lá mờ phía sau + chùm lá trên ngọn */
  let can='';for(let r=0;r<R;r++)for(const sd of [-1,1])for(let q=0;q<(small?2:3);q++)can+='<ellipse cx="'+(cx+sd*W*(.09+q*(small?.2:.145))).toFixed(0)+'" cy="'+(92+r*rh+(rd()-.5)*34).toFixed(0)+'" rx="'+(W*(small?.17:.11)).toFixed(0)+'" ry="'+(74+rd()*18).toFixed(0)+'" fill="#d3e8b8"/>';
  for(let q=0;q<9;q++)lv+=leaf(cx+3,66+(q%3)*16,-90+(q-4)*24,1.25);
  const tk='M'+(cx-34)+' '+(H-22)+'C'+(cx-16)+' '+(H-120)+' '+(cx-22)+' '+(H*.55)+' '+(cx-9)+' 150Q'+cx+' 96 '+(cx+4)+' 60Q'+(cx+7)+' 110 '+(cx+10)+' 150C'+(cx+20)+' '+(H*.55)+' '+(cx+14)+' '+(H-120)+' '+(cx+36)+' '+(H-22)+'Z';
  return '<svg class="tree"'+(small?'':' data-big')+' viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Cây từ vựng"><ellipse cx="'+cx+'" cy="'+(H-20)+'" rx="'+W*.36+'" ry="17" fill="#7fb95c"/><ellipse cx="'+cx+'" cy="'+(H-24)+'" rx="'+W*.27+'" ry="10" fill="#97cb70"/>'+can+'<path d="'+tk+'" fill="#7a4a2b"/>'+br+'<path d="'+tk+'" fill="#7a4a2b" stroke="#5a1a0a" stroke-width="2"/><path d="M'+(cx-6)+' '+(H-60)+'Q'+(cx-10)+' '+H*.6+' '+cx+' 190M'+(cx+9)+' '+(H-90)+'Q'+(cx+6)+' '+H*.6+' '+(cx+4)+' 240" stroke="#a06a42" stroke-width="3" fill="none" stroke-linecap="round"/>'+lv+fl+'</svg>'}
function petals(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='petals';d.innerHTML=Array.from({length:34},(_,i)=>'<i style="left:'+Math.random()*100+'%;background:'+HUE[i%5][0]+';animation-delay:'+(Math.random()*1.6).toFixed(2)+'s;animation-duration:'+(2.6+Math.random()*2).toFixed(2)+'s"></i>').join('');document.body.append(d);setTimeout(()=>d.remove(),6500)}

/* ---------- trang cây ---------- */
const gInfo=v=>'<div class="v big"><span class="h">'+esc(v.w)+'</span> <span class="p">'+esc(v.p)+'</span>'+(v.i?'<div class="i">/'+esc(v.i)+'/</div>':'')+'<div class="n">'+esc(v.vi)+'</div>'+gOf(v)+(v.x?'<div class="x">'+esc(v.x)+'</div>':'')+'<div class="bar"><button class="btn sm" data-say="w">🔊 Từ</button>'+(v.x?'<button class="btn sm" data-say="x">🔊 Ví dụ</button>':'')+'</div></div>';
const sayBind=(D,v)=>D.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>voice(b.dataset.say==='w'?v.w:v.x));
const steps=a=>'<ol class="gst">'+[['copy','1','Chép từ'],['prac','2','Luyện tập'],['final','3','Vòng cuối'],['done','🌸','Nở hoa']].map(([k,n,t],i,L)=>{const c=L.findIndex(x=>x[0]===a);return'<li class="'+(i<c?'ok':i===c?'on':'')+'"><b>'+(i<c?'✓':n)+'</b>'+t+'</li>'}).join('')+'</ol>';
function garden(fresh){
  const D=$('#garden');gPop=null;$('#gback').hidden=!gQuick;$('#drill').hidden=!gQuick;D.hidden=gQuick;if(gQuick){drill();return}
  if(S.run&&S.run.on){run();return}
  const L=gAll(),A=gSet(),B=L.filter(v=>stg(v)<3),F=L.filter(v=>stg(v)===3),small=D.clientWidth/(z/100)<900,P=small?8:16,pg=Math.max(1,Math.ceil(L.length/P));gPage=Math.min(gPage,pg-1);
  if(fresh&&fresh.length){const i=L.findIndex(v=>v.w===fresh[0]);if(i>=0)gPage=Math.floor(i/P)}
  const grp=[...(clip.pts||[]).map((p,i)=>[''+i,p[1]]),['x','Cả clip']];
  let h='<div class="gh"><div><h2>Cây từ vựng</h2><p>'+esc(clip.title)+'</p></div><div class="gc"><b>'+F.length+'</b><span>/ '+L.length+' từ đã nở</span></div></div>';
  h+='<div class="g2"><div class="gt1">'+tree(L,gPage,small,fresh)+(L.length?'':'<div class="ge"><b>Cây đang chờ từ của chị</b><br>Chọn một nhóm bên dưới, hoặc bấm vào từ gạch chân trong script để lưu.</div>')+(pg>1?'<div class="bar gpg"><button class="btn sm" data-g="pv"'+(gPage?'':' disabled')+'>◀</button><b>Cây '+(gPage+1)+' / '+pg+'</b><button class="btn sm" data-g="nx"'+(gPage<pg-1?'':' disabled')+'>▶</button></div>':'')+'</div><div class="gs">';
  if(S.run)h+='<div class="gb1"><b>Đang học dở '+S.run.ids.length+' từ</b><div class="bar"><button class="btn pri" data-g="resume">Học tiếp ▶</button><button class="btn" data-g="drop">Bỏ lượt này</button></div></div>';
  else if(B.length){const k=Math.min(A.batch||B.length,B.length);h+='<div class="gb1"><b>Cách chép</b><div class="seg"><button data-how="type" class="'+(A.how==='type'?'on':'')+'">⌨️ Gõ phím<small>laptop</small></button><button data-how="pen" class="'+(A.how==='pen'?'on':'')+'">✍️ Viết bút<small>máy tính bảng</small></button></div>'+
    '<b>Mỗi từ chép <output>'+A.n+'</output> lần</b><div class="bar"><button class="btn sm" data-n="-1" aria-label="Bớt 1 lần">−</button><input type="range" id="gn" min="5" max="25" value="'+A.n+'" aria-label="Số lần chép"><button class="btn sm" data-n="1" aria-label="Thêm 1 lần">＋</button></div>'+
    '<b>Số từ mỗi lượt</b><div class="seg s4">'+[3,5,10,0].map(n=>'<button data-b="'+n+'" class="'+(A.batch===n?'on':'')+'">'+(n||'Hết nụ')+'</button>').join('')+'</div><button class="btn pri wide" data-g="start">Bắt đầu học '+k+' từ ▶</button></div>'}
  else if(L.length)h+='<div class="gb1 all"><b>🌸 Cả cây đã nở hết rồi!</b><p>Lưu thêm từ mới, hoặc bấm vào bông hoa để cho nó về nụ và học lại.</p></div>';
  h+='<div class="gb1"><b>Thêm từ lên cây</b><div class="bar"><select id="gg" aria-label="Chọn phần của clip">'+grp.map(o=>'<option value="'+o[0]+'">'+esc(o[1])+'</option>').join('')+'</select></div><div class="bar" id="gga"></div></div>';
  if(L.length){const Z=gOpen==='bud'?B:F;h+='<div class="gb1 gl"><div class="seg"><button data-o="bud" class="'+(gOpen==='bud'?'on':'')+'">Chưa thuộc ('+B.length+')</button><button data-o="fl" class="'+(gOpen==='fl'?'on':'')+'">Đã nở ('+F.length+')</button></div><ul>'+(Z.map(v=>'<li><button data-gw="'+esc(v.w)+'"><svg viewBox="-46 -46 92 92" aria-hidden="true">'+(stg(v)===3?flower(L.indexOf(v),40):'<g transform="scale(1.5)">'+bud(L.indexOf(v),stg(v)>0)+'</g>')+'</svg><span><b>'+esc(v.w)+'</b><small>'+esc(v.vi)+'</small></span>'+(S.vw&&S.vw[v.w]&&stg(v)<3?'<em>sai '+S.vw[v.w]+' lần</em>':'')+'</button></li>').join('')||'<li class="src">'+(gOpen==='bud'?'Không còn từ nào chưa thuộc.':'Chưa có bông nào nở.')+'</li>')+'</ul></div>'}
  h+='<button class="btn sm" data-g="quick">Ôn nhanh, không tính nở hoa</button></div></div>';
  D.innerHTML=h;
  const grpV=()=>{const g=$('#gg').value,PT=clip.pts||[[0]];return V.filter(v=>v.vi&&!inG(v)&&(g==='x'||(()=>{const n=+g,t=v.t+(clip.off||0);return t>=PT[n][0]&&(!PT[n+1]||t<PT[n+1][0])})()))},
   ga=()=>{const a=grpV(),c=a.filter(v=>v.c);$('#gga').innerHTML=(c.length&&c.length<a.length?'<button class="btn sm grn" data-add="c">＋ '+c.length+' từ ⭐ Phải học</button>':'')+(a.length?'<button class="btn sm'+(c.length&&c.length<a.length?'':' grn')+'" data-add="a">＋ Cả '+a.length+' từ</button>':'<span class="src" style="margin:0">Phần này đã lên cây hết.</span>');$('#gga').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{grpV().filter(v=>b.dataset.add==='a'||v.c).forEach(v=>{S.pick=S.pick||{};S.pick[v.w]=1;if(S.hide)delete S.hide[v.w]});save();snd('ok');LS.set('gg',$('#gg').value);garden()})};
  const lg=LS.get('gg','0');if([...$('#gg').options].some(o=>o.value===lg))$('#gg').value=lg;$('#gg').onchange=()=>{LS.set('gg',$('#gg').value);ga()};ga();
  const up=o=>{LS.set('gset',Object.assign(gSet(),o));garden()};
  D.querySelectorAll('[data-how]').forEach(b=>b.onclick=()=>up({how:b.dataset.how}));D.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>up({batch:+b.dataset.b}));
  D.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>up({n:Math.max(5,Math.min(25,gSet().n+ +b.dataset.n))}));
  const gn=$('#gn');if(gn){gn.oninput=()=>D.querySelector('output').textContent=gn.value;gn.onchange=()=>up({n:+gn.value})}
  D.querySelectorAll('.gl [data-o]').forEach(b=>b.onclick=()=>{gOpen=b.dataset.o;garden()});
  D.querySelectorAll('[data-gw]').forEach(b=>{b.onclick=()=>card(gOf1(b.dataset.gw));b.onkeydown=e=>{if(b.tagName==='g'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card(gOf1(b.dataset.gw))}}});
  D.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const k=b.dataset.g;
    if(k==='pv')gPage--;if(k==='nx')gPage++;if(k==='quick')gQuick=true;if(k==='drop')S.run=null;if(k==='resume')S.run.on=1;
    if(k==='start'){const A=gSet(),ids=B.slice(0,A.batch||B.length).map(v=>v.w);S.run={on:1,ids,step:'copy',i:0,done:0,q:[],n:A.n,how:A.how}}
    save();garden()})}
/* bấm cụm gạch chân trong script: xem nghĩa và lưu lên cây */
function wordCard(v){dlg.innerHTML=gInfo(v)+'<div class="bar"><button class="btn grn" data-s>'+(inG(v)?'🌸 Đã lên cây':'🌱 Lưu lên cây từ vựng')+'</button><button class="btn" data-j>▶ Nghe câu này</button><button class="btn" data-x>Đóng</button></div>';if(inG(v))dlg.querySelector('[data-s]').disabled=true;if(!dlg.open)dlg.showModal();
  dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if(D.say)voice(D.say==='w'?v.w:v.x);if('x'in D)dlg.close();if('s'in D){gAdd(v);snd('ok');dlg.close();cards();gToast('Đã lưu “'+v.w+'” lên cây từ vựng.')}if('j'in D){dlg.close();go(v.u,true)}};voice(v.w)}
function card(v){if(!v)return;const f=stg(v)===3;dlg.innerHTML=gInfo(v)+'<div class="bar"><button class="btn sm" data-j>Nghe câu này trong video</button>'+(f?'<button class="btn sm" data-r>Cho về nụ, học lại</button>':'')+'<button class="btn sm" data-d>Bỏ khỏi cây</button><button class="btn grn" data-x>Đóng</button></div>';if(!dlg.open)dlg.showModal();
  dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if(D.say)voice(D.say==='w'?v.w:v.x);if('x'in D)dlg.close();if('r'in D){S.vg[v.w]=0;save();dlg.close();garden()}if('d'in D){gDel(v);dlg.close();garden()}if('j'in D){dlg.close();const i=v.u;$('#tabs [data-m=vocab]').click();go(i,true)}};voice(v.w)}

/* ---------- một lượt học ---------- */
function run(){
  const D=$('#garden'),R=S.run,exit='<button class="btn sm" id="gx">✕ Nghỉ, để dành học tiếp</button>';
  R.ids=R.ids.filter(w=>gOf1(w));if(!R.ids.length){S.run=null;save();return garden()}
  const bindX=()=>{$('#gx').onclick=()=>{R.on=0;save();hush();garden()}};
  const prac=()=>{R.step='prac';R.done=0;R.q=[...shuf(R.ids).map(w=>({w,k:'listen'})),...shuf(R.ids).map(w=>({w,k:'cloze'}))];R.tot=R.q.length;R.ok=0};
  if(R.step==='copy'&&R.i>=R.ids.length)prac();
  if(R.step==='copy'||R.re){const w=R.re||R.ids[R.i],v=gOf1(w);
    D.innerHTML='<div class="gr">'+steps(R.step)+exit+'</div>'+(R.re?'<p class="ga1">Từ này vừa sai, mình chép lại '+R.n+' lần, lát nữa câu này sẽ hỏi lại.</p>':'<p class="ga1">Ải chép từ · từ '+(R.i+1)+' / '+R.ids.length+'</p>')+'<div class="g3">'+gInfo(v)+'<div><div class="bar"><b id="gk"></b><span class="pg" style="background:var(--line)"><i id="gki"></i></span><button class="btn sm" id="gh1">'+(R.how==='pen'?'⌨️ Đổi sang gõ phím':'✍️ Đổi sang viết bút')+'</button></div><div class="cps '+(R.how==='pen'?'pen':'')+'" id="cps"></div><div class="bar"><button class="btn pri" id="gnx" disabled>'+(R.re?'Luyện tiếp ▶':R.i<R.ids.length-1?'Từ tiếp theo ▶':'Qua ải, vào luyện tập ▶')+'</button></div></div></div>';
    bindX();sayBind(D,v);voice(v.w);let first=true;const N=R.n,box=$('#cps'),upd=()=>{$('#gk').textContent='Đã chép '+R.done+' / '+N;$('#gki').style.width=R.done/N*100+'%';const b=$('#gnx');if(R.done>=N&&b.disabled){b.disabled=false;snd('ok');if(!first){petals();gToast((R.how==='pen'?'Đã viết':'Đã gõ')+' đủ '+N+' lần “'+v.w+'”! 🎉');b.scrollIntoView({block:'nearest',behavior:'smooth'})}if(R.how!=='pen')b.focus()}else if(R.done<N)b.disabled=true;save()};
    $('#gh1').onclick=()=>{R.how=R.how==='pen'?'type':'pen';LS.set('gset',Object.assign(gSet(),{how:R.how}));save();run()};
    $('#gnx').onclick=()=>{R.done=0;if(R.re){R.re='';}else{S.vg=S.vg||{};S.vg[w]=Math.max(1,S.vg[w]||0);R.i++;if(R.i>=R.ids.length){prac();petals()}}save();run()};
    if(R.how==='pen'){for(let i=0;i<N;i++){const c=document.createElement('div');c.className='pb'+(i<R.done?' ok':'');c.innerHTML='<canvas aria-label="Ô viết '+(i+1)+'"></canvas><i>'+(i+1)+'</i>'+(i<2?'<span class="gd">'+esc(v.w)+'</span>':'')+'<button aria-label="Xoá ô '+(i+1)+'">✕</button>';box.append(c);const need=Math.max(40,v.w.replace(/\W/g,'').length*9);
        const cnt=()=>{R.done=box.querySelectorAll('.pb.ok').length;upd()},pad=penPad(c.querySelector('canvas'),l=>{if(l>=need&&!c.classList.contains('ok')){c.classList.add('ok');snd('tap');cnt()}});
        c.querySelector('button').onclick=()=>{pad.clear();c.classList.remove('ok');cnt()}}
      box.insertAdjacentHTML('afterend','<p class="src">Hai ô đầu có chữ mờ để tô theo. Viết đủ số ô là qua.</p>')}
    else{for(let i=0;i<N;i++){const c=document.createElement('label');c.className='cb';c.innerHTML='<i>'+(i+1)+'</i><input lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lần '+(i+1)+'"'+(i<R.done?' readonly value="'+esc(v.w)+'"':'')+'>';if(i<R.done)c.classList.add('ok');box.append(c)}
      const I=[...box.querySelectorAll('input')];I.forEach((x,i)=>{x.onpaste=x.ondrop=e=>e.preventDefault();
        /* gõ đủ cả cụm thì tự qua ô sau; bỏ sb / sth thì nhấn Enter */
        const take=f=>{x.parentNode.classList.remove('no');if(!x.readOnly&&(f?gSame(x.value,v.w):gRaw(x.value)===gRaw(v.w))){x.readOnly=true;x.parentNode.classList.add('ok');R.done=box.querySelectorAll('.ok').length;snd('tap');upd();const nx=I.find(y=>!y.readOnly);if(nx)nx.focus();return true}};x.oninput=()=>take();
        x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!x.readOnly&&x.value.trim()&&!take(1)){x.parentNode.classList.add('no');snd('no')}}}});const f=I.find(y=>!y.readOnly);if(f)f.focus({preventScroll:true})}
    upd();first=false;return}
  /* luyện tập + vòng cuối */
  if(!R.q.length){if(R.step==='prac'){R.step='final';R.q=shuf(R.ids).map(w=>({w,k:'type'}));R.tot=R.q.length;R.ok=0;R.miss=0;save();
      D.innerHTML='<div class="gr">'+steps('final')+exit+'</div><div class="gm"><h2>Vòng cuối</h2><p>Nhìn nghĩa, viết lại từ, không có gợi ý. Từ nào đúng thì nở hoa, từ nào sai thì chép lại rồi làm tới khi đúng.</p><button class="btn pri" id="gf">Vào vòng cuối ▶</button></div>';bindX();$('#gf').onclick=run;$('#gf').focus();return}
    const ids=R.ids,m=R.miss||0;S.run=null;save();garden(ids);petals();snd('ok');gToast(ids.length+' từ vừa nở hoa!'+(m?' Có '+m+' lần phải chép lại, mà giờ thuộc hết rồi.':' Vòng cuối đúng hết ngay từ đầu!'));return}
  const q=R.q[0],v=gOf1(q.w);if(!v){R.q.shift();save();return run()}
  let k=q.k,b=k==='cloze'?(v.x?blank(v):null):null;const ans=b?b.a:v.w,pen=R.how==='pen';
  let h='<div class="gr">'+steps(R.step)+exit+'</div><div class="bar"><span class="src" style="margin:0">Còn '+R.q.length+' câu</span><span class="pg" style="background:var(--line)"><i style="width:'+Math.round(R.ok/R.tot*100)+'%"></i></span></div><div class="gq">';
  let op=null;if(k==='listen'){const o=V.filter(x=>x.vi&&x.vi!==v.vi&&x.w!==v.w);op=shuf([v,...shuf(o).slice(0,3)]);h+='<div class="ask"><button class="btn" id="hr">🔊 Nghe lại</button> Từ này nghĩa là gì?</div><div class="op">'+op.map((o,i)=>'<button class="btn" data-o="'+i+'">'+'ABCD'[i]+'. '+esc(o.vi)+'</button>').join('')+'</div>'}
  else{h+='<div class="ask">'+(b?esc(b.x):esc(v.vi))+'</div><p class="src">'+(b?esc(v.vi):esc(v.p)+(/\b(sb|sth)\b/.test(v.w)?' · không cần viết sb, sth':''))+'</p>'+(pen?'<div class="pb wide"><canvas aria-label="Ô viết"></canvas><button aria-label="Xoá ô viết">✕</button></div><div class="bar"><button class="btn grn" id="sh1">Viết xong, xem đáp án</button></div>':'<input class="gt" id="gi" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh rồi nhấn Enter"><div class="bar"><button class="btn grn" id="ck">Kiểm tra</button></div>')}
  h+='<div id="gres"></div></div>';D.innerHTML=h;bindX();
  let over=false;const res=ok=>{if(over)return;over=true;snd(ok?'ok':'no');voice(v.w);S.vw=S.vw||{};
    R.q.shift();if(ok){R.ok++;if(R.step==='final'){S.vg=S.vg||{};S.vg[v.w]=3}}else{S.vw[v.w]=(S.vw[v.w]||0)+1;R.miss=(R.miss||0)+1;R.q.push(q);R.re=v.w;R.done=0}save();
    $('#gres').innerHTML='<div class="msg '+(ok?'g':'b')+'">'+(ok?(R.step==='final'?'Đúng rồi, từ này nở hoa! 🌸':'Đúng rồi!'):'Chưa đúng. Đáp án: '+esc(ans)+'. Từ này phải chép lại '+R.n+' lần.')+'</div>'+gInfo(v)+'<div class="bar"><button class="btn '+(ok?'grn':'pri')+'" id="nx1">'+(ok?'Câu tiếp ▶':'Chép lại từ này ✍️')+'</button></div>';sayBind(D,v);$('#nx1').onclick=run;$('#nx1').focus({preventScroll:true});$('#nx1').scrollIntoView({block:'nearest'})};
  if(op){voice(v.w);$('#hr').onclick=()=>voice(v.w);D.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{if(over)return;const i=+x.dataset.o;D.querySelectorAll('[data-o]').forEach((y,j)=>{y.disabled=true;y.style.opacity=1;if(op[j]===v)y.classList.add('ok');else if(j===i)y.classList.add('no')});res(op[i]===v)})}
  else if(pen){hush();let ink=0;const pad=penPad(D.querySelector('.pb canvas'),l=>ink=l);D.querySelector('.pb button').onclick=()=>{pad.clear();ink=0};
    $('#sh1').onclick=()=>{if(ink<20){gToast('Chị viết vào ô trước nhé.');return}pad.lock();const p=$('#sh1').parentNode;p.innerHTML='<div class="gans">'+esc(ans)+'</div><b>So từng chữ cái với chữ vừa viết:</b><button class="btn grn" data-y="1">✓ Viết đúng</button><button class="btn" data-y="0">✗ Viết sai</button>';p.querySelectorAll('[data-y]').forEach(x=>x.onclick=()=>{p.querySelectorAll('button').forEach(y=>y.disabled=true);res(x.dataset.y==='1')})}}
  else{hush();const g=$('#gi'),ck=()=>{if(over||!g.value.trim())return;g.readOnly=true;res(gSame(g.value,ans)||(!b&&gLoose(g.value,ans)))};$('#ck').onclick=()=>{ck();if(over)$('#ck').disabled=true};g.onpaste=e=>e.preventDefault();g.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!over){e.preventDefault();e.stopPropagation();ck();$('#ck').disabled=over}};g.focus({preventScroll:true})}
}
/* thiếu mạo từ / be / to đầu cụm vẫn tính đúng, sai chính tả thì không */
const gLoose=(a,b)=>{const f=t=>gN(t.toLowerCase().replace(/\b(a|an|the|be|to|your|do|doing)\b/g,' '));return !!f(b)&&f(a)===f(b)};
function gToast(t){const d=document.createElement('div');d.className='gtoast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),4200)}

/* ---------- ô viết bút: canvas, không có ô nhập nên bàn phím không bật lên ---------- */
let penSeen=false;
function penPad(c,onInk){const x=c.getContext('2d');let len=0,last=null,id=null,lock=false,sy=0;
  const fit=()=>{const r=c.getBoundingClientRect(),d=devicePixelRatio||1;c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);x.setTransform(d,0,0,d,0,0);x.lineCap=x.lineJoin='round';x.strokeStyle='#1b3a8a'};fit();
  const at=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  c.onpointerdown=e=>{e.preventDefault();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();if(e.pointerType==='pen')penSeen=true;
    if(e.pointerType==='touch'&&penSeen){sy=e.clientY;id='s'+e.pointerId;c.setPointerCapture(e.pointerId);return}
    if(lock||id!=null&&!String(id).startsWith('s'))return;id=e.pointerId;c.setPointerCapture(id);last=at(e)};
  c.onpointermove=e=>{if(id==='s'+e.pointerId){scrollBy(0,sy-e.clientY);sy=e.clientY;return}if(e.pointerId!==id||!last)return;
    for(const q of (e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])){const p=at(q);x.lineWidth=e.pointerType==='pen'?1.4+2.6*(q.pressure||.5):2.8;x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();len+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p}};
  c.onpointerup=c.onpointercancel=e=>{if(id==='s'+e.pointerId){id=null;return}if(e.pointerId!==id)return;id=null;last=null;onInk(len)};
  c.oncontextmenu=e=>e.preventDefault();
  return{clear(){if(lock)return;len=0;x.clearRect(0,0,c.width,c.height)},lock(){lock=true}}}

/* ---------- phụ đề tiếng Việt ----------
   Chị dán bản chép lời tiếng Việt của YouTube (có mốc giờ). Mỗi đoạn được chia về từng câu tiếng Anh cùng khoảng giờ:
   rồi ghép từng câu theo thứ tự bằng pair(). cue.v nằm ở dòng cuối của câu. */
/* ghép câu Anh với câu Việt theo đúng thứ tự, dựa vào độ dài: 1-1 là chính, khi người dịch gộp hoặc tách câu thì ghép 2-1, 1-2… Trả về [câu Anh đầu, số câu Anh, câu Việt đầu, số câu Việt] */
function pair(A,B){
  const n=A.length,m=B.length,sum=a=>a.reduce((x,y)=>x+y,0),k=sum(B)/sum(A),D=Array.from({length:n+1},()=>Array(m+1).fill(null));D[0][0]={c:0};
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){if(!D[i][j])continue;
    for(let a=1;a<=n-i;a++)for(let b=1;b<=m-j;b++){if(a>1&&b>1&&!(a===2&&b===2))continue;
      const x=sum(A.slice(i,i+a))*k,y=sum(B.slice(j,j+b)),c=D[i][j].c+Math.abs(x-y)/Math.sqrt(x+y)+(a+b-2)*1.6,o=D[i+a][j+b];
      if(!o||c<o.c)D[i+a][j+b]={c,i,j,a,b}}}
  const R=[];for(let i=n,j=m;i>0;){const o=D[i][j];R.unshift([o.i,o.a,o.j,o.b]);i=o.i;j=o.j}return R}
function viMerge(txt){
  const B=stamped(txt);if(!B)return null;let cred='';
  const G=B.map(o=>({t:o.t,x:o.x.replace(/\s+/g,' ').trim()})).filter(o=>{const m=/^(translator|người dịch|reviewer|biên dịch)\s*:/i.test(o.x);if(m)cred=o.x;return !m});
  if(G.length<3)return null;const C=S.cues.map(c=>({t:c.t,x:c.x,p:c.x.replace(/\([^)]*\)|\[[^\]]*\]/g,' ').replace(/[^A-Za-z0-9]+/g,'')}));let hit=0;
  const g=G.map(()=>[]);C.forEach((c,i)=>{if(!c.p)return;let k=-1;for(let j=0;j<G.length;j++)if(G[j].t<=c.t+S.off+.02)k=j;if(k>=0)g[k].push(i)});
  const out=C.map(()=>''),end=/[.?!…]["”’')\]]*$/;let carry='';
  g.forEach((ix,k)=>{const x=(carry+' '+G[k].x.replace(/\([^)]*\)/g,' ')).replace(/\s+/g,' ').trim();if(!x)return;if(!ix.length){carry=x;return}carry='';hit+=ix.length;
    const E=[];let a=[];ix.forEach(i=>{a.push(i);if(end.test(C[i].x.replace(/\([^)]*\)\s*$/,'').trim())){E.push(a);a=[]}});if(a.length)E.push(a);
    const W=(x.match(/[^.?!…]+(?:[.?!…]+["”’')\]]*|$)/g)||[x]).map(s=>s.trim()).filter(Boolean);
    pair(E.map(e=>e.reduce((n,i)=>n+C[i].x.length,0)),W.map(s=>s.length)).forEach(([i,a,j,b])=>{const e=E[i+a-1];out[e[e.length-1]]=W.slice(j,j+b).join(' ')})});
  return hit<C.filter(c=>c.p).length*.8?null:{out,cred}}
function viDialog(){
  dlg.innerHTML='<h2>Thêm phụ đề tiếng Việt</h2><ol><li>Mở <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+clip.id+'"><b>video trên YouTube</b></a>, để YouTube tiếng Việt như bình thường.</li><li>Dưới tên kênh bấm <b>...thêm</b>, kéo xuống bấm <b>Hiện bản chép lời</b>. Chữ hiện ra phải là tiếng Việt.</li><li>Bôi đen từ câu đầu đến câu cuối, có cả mốc giờ, nhấn <kbd>Ctrl</kbd>+<kbd>C</kbd> rồi dán vào đây.</li></ol><textarea class="paste" id="vt" placeholder="Bấm vào ô này rồi nhấn Ctrl + V"></textarea><div class="msg b" id="vm" role="status"></div><div class="bar"><button class="btn grn" data-ok>Ghép phụ đề Việt</button>'+(hasVi()?'<button class="btn" data-del>Gỡ phụ đề</button>':'')+'<button class="btn" data-x>Đóng</button></div>';
  if(!dlg.open)dlg.showModal();dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if('x'in D)dlg.close();
    if('del'in D){S.cues.forEach(c=>delete c.v);S.vcred='';S.local=true;S.lt=Date.now();save();build();view();dlg.close()}
    if('ok'in D){const t=$('#vt').value;if((t.match(/[ăđơưạảấầẩậắằặẹẻẽếềểệỉịọỏốồổộớờởợụủứừửữựỳỵỷỹ]/gi)||[]).length<t.length*.02){$('#vm').textContent='Đây chưa phải bản tiếng Việt. Chị để YouTube tiếng Việt rồi chép lại nhé.';return}
      const r=viMerge(t);if(!r){$('#vm').textContent='Mốc giờ chưa khớp với clip này. Chị chép đủ từ câu đầu đến câu cuối, có cả mốc giờ (0:12, 0:19…) nhé.';return}
      S.cues.forEach((c,i)=>{if(r.out[i])c.v=r.out[i];else delete c.v});S.vcred=r.cred;S.local=true;S.lt=Date.now();viOn=true;LS.set('vi',true);save();build();view();dlg.close();snd('ok');say('Đã có phụ đề tiếng Việt. Chị bấm “Lưu cho mọi người” để ai mở cũng thấy.','g')}}}
