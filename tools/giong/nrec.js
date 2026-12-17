// node nrec.js app.js cands.json audio.js  -> in JSON {hash:text}
const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
function grab(re){const m=re.exec(src);if(!m)return '';let i=m.index,d=0,st=false;for(let j=src.indexOf('{',i);j<src.length;j++){const c=src[j];if(c=='{')d++;else if(c=='}'){d--;if(d==0)return src.slice(i,j+1)}}return ''}
function line(re){const m=re.exec(src);if(!m)return '';const e=src.indexOf(';\n',m.index);return src.slice(m.index,e+1)}
let code='';
for(const n of ['NUM','SUB','SUP'])code+=line(new RegExp('const '+n+'\\s*='))+'\n';
code+=line(/const plain\s*=/)+'\n'+grab(/function plain\s*\(/)+'\n'+grab(/function clean\s*\(/)+'\n';
code+='const esc=s=>s;\nconst hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};';
const f=new Function(code+';return {clean,hsh}')();
const C=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const A=fs.readFileSync(process.argv[4],'utf8');const want=new Set(JSON.parse(A.slice(A.indexOf('['),A.lastIndexOf(']')+1)));
const out={};for(const c of C){let t;try{t=f.clean(c)}catch(e){continue}const h=f.hsh(t);if(want.has(h)&&!out[h])out[h]=t}
console.error('found',Object.keys(out).length,'/',want.size);console.log(JSON.stringify(out));
