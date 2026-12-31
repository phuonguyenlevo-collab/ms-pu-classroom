/* Họ từ cho phần chép word form: ho.txt → giao/ho.js (window.GIAO_HO = [[ [từ, IPA, loại, nghĩa, mp3]… ]…]).
   Chạy sau tu.js: node tools/giao/ho.js. Từ chưa có mp3 ghi ra /tmp/thieu.txt → python3 tools/giao/giong.py → đẩy kho R2 → chạy lại. */
const fs=require('fs'),vm=require('vm'),R=require('path').join(__dirname,'../..')+'/';global.window={};require(R+'giao/tu.js');
const hx=t=>{let h=5381;for(const c of t.toLowerCase())h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
const CH=new Set(),GI=new Set();for(const d of fs.readdirSync(R+'voice')){const f=R+`voice/${d}/list.js`;if(d==='chung'||!fs.existsSync(f))continue;const c={window:{}};vm.runInNewContext(fs.readFileSync(f,'utf8'),c);const L=c.window.PU_VOICE||[];if(d==='giao'){L.forEach(m=>GI.add(m));continue}const r=new Set(c.window.PU_VOICE_RIENG||L);L.forEach(m=>r.has(m)||CH.add(m))}
const IPA=new Map(fs.readFileSync(R+'ielts/shadow-ipa.js','utf8').split(/\\n|\n/).map(l=>{const k=l.indexOf(' ');return[l.slice(0,k).replace(/^.*[`"']/,''),l.slice(k+1)]}));
const TU={};for(const g of window.GIAO_TU)for(const w of g.w){const k=w[0].toLowerCase(),t=TU[k]=TU[k]||['',''];t[0]=t[0]||w[1];t[1]=t[1]||w[5]}
/* phiên âm soạn tay cho từ không có trong hai nguồn trên */
const TAY=fs.existsSync(__dirname+'/ho_ipa.txt')?Object.fromEntries(fs.readFileSync(__dirname+'/ho_ipa.txt','utf8').trim().split('\n').map(l=>{const k=l.indexOf(' ');return[l.slice(0,k),l.slice(k+1)]})):{};
const mi=[],mm=[],out=[],dau={};
fs.readFileSync(__dirname+'/ho.txt','utf8').split('\n').forEach((l,n)=>{if(!l.trim()||l[0]==='#')return;const F=l.split(';').map(x=>{const m=x.trim().match(/^([a-z-]+) ([nvar](?:\/[nvar])*) (.+)$/);if(!m)throw Error(`dòng ${n+1}: ${x}`);const w=m[1],t=TU[w]||['',''],i=t[0]||(TAY[w]||IPA.get(w)?`/${TAY[w]||IPA.get(w)}/`:'');if(!i)mi.push(w);const h=hx(w),a=CH.has(h)?'':t[1]||(GI.has(h)?`voice/giao/${h}.mp3`:'');if(!a&&!CH.has(h))mm.push(w);return[w,i,m[2],m[3],a]});
 if(new Set(F.map(f=>f[0])).size<F.length)throw Error('trùng từ dòng '+(n+1));if(dau[F[0][0]])console.log('trùng họ',F[0][0]);dau[F[0][0]]=1;out.push(F)});
fs.writeFileSync(R+'giao/ho.js','/* sinh bằng tools/giao/ho.js từ ho.txt, đừng sửa tay */\nwindow.GIAO_HO=[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n];\n');
fs.writeFileSync('/tmp/thieu.txt',[...new Set(mm)].join('\n'));console.log(out.length,'họ,',out.flat().length,'từ, thiếu IPA:',[...new Set(mi)].join(' '),'\nchưa có mp3:',new Set(mm).size);
