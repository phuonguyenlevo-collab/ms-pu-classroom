// node assets.js : tải Twemoji còn thiếu cho mọi unit + in danh sách câu cần thu âm (speech.json)
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const R=path.resolve(__dirname,'../../bai/starters-gr');
const units=fs.readdirSync(R).filter(d=>/^[ur]\d+$/.test(d));
const codes=new Set(['1f9d2','1f9f0','1f48e','1f40a']);
for(const u of units){const src=fs.readFileSync(path.join(R,u,'data.js'),'utf8');(src.match(/['"]([0-9a-f]{4,5}(?:-[0-9a-f]{4,5})*)(?:\*\d+)?/g)||[]).forEach(m=>codes.add(m.slice(1).replace(/\*\d+$/,'')));
 (src.match(/\b1f[0-9a-f]{3}(-[0-9a-f]{4,5})*\b|\b2[0-9a-f]{3}(-fe0f)?\b/g)||[]).forEach(c=>codes.add(c))}
fs.mkdirSync(path.join(R,'img'),{recursive:true});
for(const c of codes){const f=path.join(R,'img',c+'.svg');if(fs.existsSync(f))continue;
 try{execSync(`curl -sf -o "${f}" https://raw.githubusercontent.com/jdecked/twemoji/main/assets/svg/${c}.svg`);console.log('img',c)}catch(e){console.log('MISSING',c)}}
