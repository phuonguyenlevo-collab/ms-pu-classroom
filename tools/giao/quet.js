/* Tự dò bảng từ vựng trong một bài bất kỳ (không cần biết bài viết theo mẫu nào): đọc mã JS, tìm mọi dòng có từ + phiên âm + nghĩa.
   quet(danh sách file) → [{h: tên nhóm, w:[[từ, IPA, loại, nghĩa]]}] theo đúng thứ tự trong bài. */
const fs=require('fs');let ac;for(const p of ['acorn','/opt/node-tools/node_modules/acorn'])try{ac=ac||require(p)}catch(e){}
if(!ac)throw Error('Cần acorn: npm i -g acorn');
const VN=/[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i,CH=/[ˈˌəɪʊæɒʌɑɔɜɛʃʒθðŋː]/;
const sach=s=>String(s).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const laIPA=s=>typeof s==='string'&&s.length<70&&!VN.test(s)&&!/[<>=;]/.test(s)&&(/^\/[^/]+\/( ?[,(].*)?$/.test(s.trim())||(CH.test(s)&&/^[\p{Ll}ˈˌː .()ˑ-]+$/u.test(s)));
const POS=/^(nou|phr\. ?v|v\. ?phr|n\. ?phr|n|v|adj|adv|prep|conj|pron|det|phr|phr ?v|phrase|idiom|exp|v\/n|n\/v|n ?p|np|vp|coll|collocation|to v|v-ing|modal|num|number|interj|excl|c|u|câu|noun|verb|adjective|adverb|[nv]\.? ?p(hr)?|[a-z]{1,4} ?[\/,] ?[a-z]{1,4})\.?$/i;
const laTu=s=>{s=sach(s);return s.length>1&&s.length<=48&&/^[A-Za-z(+]/.test(s)&&!VN.test(s)&&!/_{2,}|[=<>{}…]|\.$/.test(s)&&!CH.test(s)&&s.split(' ').length<=7};
const gt=n=>{if(!n)return;switch(n.type){case'Literal':return n.value;case'TemplateLiteral':return n.expressions.length?undefined:n.quasis[0].value.cooked;case'UnaryExpression':return;case'ArrayExpression':return n.elements.map(gt)}};
const nghia=(a,k)=>{const S=a.slice(k+1).filter(x=>typeof x==='string'&&/\p{L}/u.test(x)&&!POS.test(x.trim())&&!laIPA(x));if(!S.length)return'';if(VN.test(S[0]))return S[0];const v=S.slice(1).find(x=>VN.test(x)&&x.length<90);return v&&(S[0].length>15||S[0].includes(' '))?v:S[0].length<=20&&!v&&!S[0].includes(' ')?S[0]:v||''};
function quet(F){const N=[],da=new Set();let nh='';
 const them=(w,i,p,v)=>{w=sach(w).split(' – ')[0].replace(/–/g,'-').replace(/ *\([^)]*\)/g,'').replace(/ *\+ .*$/,'').trim();v=sach(v||'').replace(/^=\s*/,'');if(!w||!laTu(w)||!v||v.length>110)return;const k=w.toLowerCase();if(da.has(k))return;da.add(k);i=sach(i||'');if(i.includes(' – '))i=i.split(' – ')[0].replace(/\/$/,'')+'/';if(i&&i[0]!=='/')i='/'+i+'/';if(!N.length||N[N.length-1].h!==nh)N.push({h:nh,w:[]});N[N.length-1].w.push([w,i,sach(p||'').replace(/\.$/,''),v])};
 const dong=(a,key)=>{const k=a.findIndex(laIPA);if(k<0){if(a.length===3&&laTu(a[0]||'')&&!POS.test(a[0])&&typeof a[1]==='string'&&POS.test(a[1])&&VN.test(a[2]||''))return them(a[0],'',a[1],a[2]);
   if(a.length===3&&typeof a[0]==='string'&&VN.test(a[0])&&a[0].length<60&&laTu(a[1]||'')&&typeof a[2]==='number')return them(a[1],'','',a[0]);
   if(key!=null&&a.length===3&&a[0]===''&&POS.test(a[1]||''))them(key,'',a[1],a[2]);return}
  if(a.filter(laIPA).length>1)return;const T=a.slice(0,k).filter(x=>typeof x==='string'&&laTu(x)&&!POS.test(x.trim()));const w=k===0||!T.length?key:T[T.length-1];if(w==null)return;
  them(w,a[k],a.find((x,j)=>j!==k&&typeof x==='string'&&x!==w&&POS.test(x.trim())),nghia(a,k)||a.slice(0,k).filter(x=>typeof x==='string'&&VN.test(x))[0])};
 const di=(n,key)=>{if(!n||typeof n.type!=='string')return;const cu=nh;
  if(n.type==='Literal'&&typeof n.value==='string'){const m=n.value.match(/^([A-Za-z][A-Za-z '’-]{1,40}?) (\/[^/]+\/) = ([^=.]{2,60})$/);if(m)them(m[1],m[2],'',m[3])}
  if(n.type==='ArrayExpression')dong(n.elements.map(gt),key);
  else if(n.type==='CallExpression')dong(n.arguments.map(gt));
  else if(n.type==='ObjectExpression'){const o={};for(const p of n.properties)if(p.key&&p.value)o[p.key.name||p.key.value]=gt(p.value);
   const ik=Object.keys(o).find(k=>laIPA(o[k]));
   if(ik){const w=[o.w,o.word,o.en,o.term,o.t].find(x=>typeof x==='string'&&laTu(x)&&!POS.test(x))||key,v=[o.vi,o.v,o.m,o.mean,o.nghia,o.vn].find(x=>typeof x==='string'&&!laIPA(x));if(w)them(w,o[ik],[o.pos,o.p,o.t].find(x=>typeof x==='string'&&POS.test(x)),v)}
   const h=[o.title,o.t,o.ten,o.name,o.h,o.n].find(x=>typeof x==='string'&&sach(x).length>2&&sach(x).length<70&&/\p{L}/u.test(x));if(!ik&&h)nh=sach(h).replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').trim()}
  for(const k in n){if(k==='type')continue;const c=n[k];if(Array.isArray(c))c.forEach(x=>x&&di(x));else if(c&&typeof c.type==='string')di(c,n.type==='Property'&&k==='value'?(n.key.name||n.key.value):n.type==='VariableDeclarator'?null:undefined)}
  if(n.type==='ObjectExpression')nh=cu};
 for(const f of F){const s=fs.readFileSync(f,'utf8'),J=/\.html$/.test(f)?[...s.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]):[/\.json$/.test(f)?'('+s+')':s];
  for(const j of J){if(!/[ˈˌəɪʊæɒʌɑɔɜː]/.test(j))continue;let t;try{t=ac.parse(j,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true})}catch(e){try{t=ac.parse(j,{ecmaVersion:'latest',sourceType:'module'})}catch(x){continue}}di(t)}}
 return N}
module.exports=quet;
