/* Chấm câu nói/viết của học sinh (Flyers).
   1) Nếu web đã nối Google Sheet và Code.gs có chức năng 'grade' (AI Gemini) → AI chấm + sửa ngữ pháp.
   2) Không có AI → máy tự chấm: ý đúng (từ khoá) + lỗi ngữ pháp hay gặp ở trình độ Flyers. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
const words=s=>norm(s).replace(/'s\b/g,' is').replace(/n't\b/g,' not').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'m\b/g,' am').split(' ').filter(Boolean);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const url=()=>(window.PU_CONFIG||{}).scriptUrl||'';
const ai=()=>!!url()&&LS.get('pu-ai-ok',false)&&Date.now()>LS.get('pu-ai-off',0);
/* ---------- word diff (LCS) ---------- */
function diff(a,b){const A=a.split(/\s+/).filter(Boolean),B=b.split(/\s+/).filter(Boolean);const n=A.length,m=B.length;const D=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 const eq=(x,y)=>norm(x)===norm(y);
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)D[i][j]=eq(A[i],B[j])?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);
 let i=0,j=0,out=[],changed=false;while(i<n||j<m){if(i<n&&j<m&&eq(A[i],B[j])){out.push(esc(B[j]));i++;j++}else if(j<m&&(i>=n||D[i][j+1]>=D[i+1][j])){out.push(`<ins>${esc(B[j])}</ins>`);j++;changed=true}else{out.push(`<del>${esc(A[i])}</del>`);i++;changed=true}}
 return changed?out.join(' '):''}
/* ---------- local grammar fixes ---------- */
const SUBJ3="(?!There\\b|This\\b|That\\b|What\\b|Where\\b|Who\\b|How\\b|Look\\b|Yes\\b|No\\b|I\\b)(?:he|she|it|dad|mum|mom|grandma|grandpa|grandmother|grandfather|[Tt]he (?:boy|girl|man|woman|teacher|waiter|singer|artist|king|queen|mechanic|police officer|snowman|swan|bird|train|cat|dog)|[A-Z][a-z]+)";
const BASEV=['cook','make','play','read','sing','paint','ski','snowboard','wear','throw','send','mend','fix','swim','fly','eat','drink','smile','laugh','stand','sit','carry','give','hold','help','go','look','talk','walk','run','write','draw','listen','watch','cry','sleep','study','dance','ride','drive','wave','catch','post','open','climb','take','buy','sell','fall','use','work','teach','learn','jump','skate'];
const ING=v=>({run:'running',swim:'swimming',sit:'sitting',cut:'cutting',make:'making',ride:'riding',drive:'driving',write:'writing',smile:'smiling',dance:'dancing',give:'giving',take:'taking',use:'using',wave:'waving',skate:'skating',ski:'skiing',come:'coming'}[v]||v+'ing');
const S3=v=>({have:'has',go:'goes',do:'does',watch:'watches',catch:'catches',fly:'flies',cry:'cries',study:'studies',teach:'teaches',fix:'fixes',wash:'washes'}[v]||v+'s');
const VOW=/^(a|e|i|o|u)/i, ANEX=/^(uniform|university|useful|european|one)/i;
function fix(txt){let s=' '+txt.trim().replace(/\s+/g,' ')+' ';const notes=[];const add=n=>{if(!notes.includes(n))notes.push(n)};
 const rep=(re,f,n)=>{const t=s.replace(re,f);if(t!==s){s=t;add(n)}};
 rep(new RegExp(`\\b(${SUBJ3}) have got\\b`,'g'),'$1 has got','Ngôi thứ 3 số ít (he/she/tên 1 người) dùng <b>has got</b>, không dùng have got.');
 rep(new RegExp(`\\b(${SUBJ3}) have\\b(?! to)`,'g'),'$1 has','Ngôi thứ 3 số ít dùng <b>has</b>.');
 rep(/\b(they|we|you|I) has\b/gi,'$1 have','I/you/we/they dùng <b>have</b>.');
 rep(new RegExp(`\\b(${SUBJ3}) don't\\b`,'g'),"$1 doesn't",'Ngôi thứ 3 số ít phủ định dùng <b>doesn\'t</b>.');
 rep(new RegExp(`\\b(${SUBJ3}) are\\b`,'g'),'$1 is','Một người/vật dùng <b>is</b>.');
 rep(/\b(they|we|you) is\b/gi,'$1 are','They/we/you dùng <b>are</b>.');
 rep(/\bI (is|are)\b/g,'I am','Với I dùng <b>am</b>.');
 // is + base verb → V-ing
 rep(new RegExp(`\\b(is|are|am|'s|'re|'m) (${BASEV.join('|')})\\b(?!s)`,'gi'),(m,a,v)=>`${a} ${ING(v.toLowerCase())}`,'Đang làm gì → <b>is/are + V-ing</b> (vd: She is <b>cooking</b>).');
 // missing be before V-ing
 const NOTV=/^(thing|king|morning|evening|ceiling|swing|ring|sing|bring|wing|spring|nothing|something|anything|everything|building|string|ceiling|pudding)$/i;
 rep(new RegExp(`\\b(${SUBJ3}) (\\w+ing)\\b`,'g'),(m,a,v)=>NOTV.test(v)||/^(there|this|that|what|where|who|it's|skiing|snowboarding)$/i.test(a)?m:`${a} is ${v}`,'Thiếu <b>is/are</b> trước V-ing.');
 rep(/\b(they|we|you) (\w+ing)\b/gi,(m,a,v)=>/^(thing|king|morning|evening|nothing|something|anything|everything|building)$/i.test(v)?m:`${a} are ${v}`,'Thiếu <b>are</b> trước V-ing.');
 // she wear a dress → is wearing
 rep(new RegExp(`\\b(${SUBJ3}) wear\\b`,'g'),'$1 is wearing','Tả trang phục trong tranh dùng <b>is wearing</b>.');
 rep(/\b(they) wear\b/gi,'$1 are wearing','Tả trang phục trong tranh dùng <b>are wearing</b>.');
 // 3rd person -s
 rep(new RegExp(`(?<!\\b(?:[Dd]oes|[Dd]id|[Cc]an|[Cc]ould|[Ww]ill|[Ww]ould|[Mm]ust|[Ss]hould|to|[Dd]oesn't|[Dd]idn't|[Cc]an't|[Ll]et) )\\b(${SUBJ3}) (look|like|want|need|feel|live|love|go|play|read)\\b`,'g'),(m,a,v)=>`${a} ${S3(v)}`,'Hiện tại đơn ngôi thứ 3 số ít: động từ thêm <b>-s/-es</b> (She <b>looks</b> happy).');
 // a/an
 rep(/\b(a) (\w+)/gi,(m,a,w)=>VOW.test(w)&&!ANEX.test(w)?(a==='A'?'An ':'an ')+w:m,'Trước nguyên âm (a, e, i, o, u) dùng <b>an</b>.');
 rep(/\b(an) (\w+)/gi,(m,a,w)=>!VOW.test(w)&&!/^(hour|honest)/i.test(w)?(a==='An'?'A ':'a ')+w:m,'Trước phụ âm dùng <b>a</b>.');
 // there is + plural
 rep(/\b(there|There) is (two|three|four|five|six|seven|eight|nine|ten|some|many|lots|a lot)\b/g,'$1 are $2','Số nhiều dùng <b>There are</b>.');
 rep(/\b(there|There) are (a|an|one)\b/g,'$1 is $2','Số ít dùng <b>There is</b>.');
 // hair long black → long black hair
 rep(/\bhair((?:\s+(?:long|short|curly|straight|wavy|blonde|black|brown|red|grey|gray|white|dark|fair))+)\b/gi,(m,adj)=>adj.trim()+' hair','Tính từ đứng <b>trước</b> danh từ: <b>long black hair</b>.');
 // he/she has hair → has got? fine. "She is have" etc.
 rep(/\b(is|are) (has|have)\b/gi,'$2','Không dùng is/are với has/have.');
 s=s.trim();if(s&&/^[a-z]/.test(s))s=s[0].toUpperCase()+s.slice(1);
 if(s&&!/[.!?]$/.test(s))s+='.';
 return {s,notes}}
/* ---------- local grade ---------- */
function local(o){const W=words(o.ans);const txt=norm(o.ans);const tips=[];
 const f=fix(o.ans);
 let content=0;
 if(o.free){const used=(o.words||[]).filter(w=>txt.includes(w.toLowerCase()));const sents=o.ans.split(/[.!?]+/).filter(x=>x.trim().split(/\s+/).length>=3).length;
  content=Math.min(6,used.length+Math.min(3,sents));
  if(sents<3)tips.push('Nói thêm vài câu nữa nhé: thời tiết, nơi chốn, mỗi bạn đang làm gì, trông thế nào.');
  if(used.length<3)tips.push('Dùng thêm từ trong tranh: '+(o.words||[]).slice(0,6).map(w=>'<b>'+esc(w)+'</b>').join(', ')+'…');}
 else{const G=o.keys||[];let hit=0;const miss=[];G.forEach(g=>{if(g.some(k=>txt.includes(k.toLowerCase())))hit++;else miss.push(g[0])});
  content=G.length?Math.round(6*hit/G.length):3;
  if(miss.length)tips.push('Câu trả lời chưa đủ ý – nhìn lại tranh nhé (gợi ý: <b>'+miss.map(esc).join(', ')+'</b>).')}
 let gram=4-Math.min(4,f.notes.length);
 const full=W.length>=4;if(!full&&!o.free){gram=Math.max(0,gram-2);tips.push('Trả lời <b>cả câu</b> nha (Flyers cần câu đầy đủ, vd: '+esc(o.model[0])+').')}
 let score=Math.max(0,Math.min(10,content+gram));if(!full&&!o.free)score=Math.min(score,7);if(content===0)score=Math.min(score,3);
 return {score,corrected:f.s,diff:f.notes.length?diff(o.ans.trim(),f.s):'',tips:f.notes.concat(tips),model:o.model[0],ai:false}}
/* ---------- AI grade via Apps Script ---------- */
async function viaAI(o){const u=url();if(!u||Date.now()<LS.get('pu-ai-off',0))return null;
 const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),15000);
 try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'grade',level:'flyers',q:o.q,ans:o.ans,model_answer:o.model.join(' / '),keywords:(o.keys||[]).flat(),context:o.context,free:o.free}),signal:ctl.signal});
  clearTimeout(to);const j=await r.json();if(!j||j.error||typeof j.score!=='number'){LS.set('pu-ai-ok',false);LS.set('pu-ai-off',Date.now()+10*60e3);return null}
  LS.set('pu-ai-ok',true);const sc=Math.max(0,Math.min(10,Math.round(j.score)));const corr=String(j.corrected||'').trim();
  const tips=[];if(j.tip_vi)tips.push(esc(j.tip_vi));(j.errors||[]).forEach(e=>{if(typeof e==='string')tips.unshift(esc(e).replace(/(.+?)\s*(→|->)\s*(.+)/,'<s>$1</s> → <b>$3</b>'));else if(e&&e.why_vi)tips.push(`<b>${esc(e.wrong||'')}</b> → <b>${esc(e.right||'')}</b>: ${esc(e.why_vi)}`)});
  return {score:sc,corrected:corr||o.ans,diff:corr?diff(o.ans.trim(),corr):'',tips,model:o.model[0],ai:true}}
 catch(e){clearTimeout(to);LS.set('pu-ai-off',Date.now()+5*60e3);return null}}
async function status(){const u=url();if(!u)return false;try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'aiStatus'})});const j=await r.json();const ok=!!(j&&j.ai);LS.set('pu-ai-ok',ok);if(ok)LS.set('pu-ai-off',0);return ok}catch(e){return false}}
async function setKey(pin,key){const u=url();if(!u)return {error:'Chưa nối Google Sheet'};try{const r=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'setAIKey',pin,key})});const j=await r.json();if(j&&j.ok&&j.test&&typeof j.test.score==='number'){LS.set('pu-ai-ok',true);LS.set('pu-ai-off',0)}return j}catch(e){return {error:'Không kết nối được'}}}
async function grade(o){return (await viaAI(o))||local(o)}
window.GR={grade,local,fix,norm,words,ai,diff,status,setKey,url};
})();
