const fs=require('fs');const R='/tmp/tet/';let art=fs.readFileSync(R+'art.js','utf8');
const keep=['mai','nu','den','lixi','tet','dua','phao','trong','but','quat','la','en','heo','neu','de'];
// bỏ symbol không dùng
art=art.replace(/<symbol id="(\w+)"[\s\S]*?<\/symbol>\n?/g,(m,id)=>keep.includes(id)?m:'');
const cut=(s,a,b)=>{const i=s.indexOf(a);const j=s.indexOf(b,i);if(i<0||j<0)throw a;return s.slice(0,i)+s.slice(j)};
art=cut(art,'/* mây ngũ sắc */','/* pháo hoa */');art=cut(art,'/* trống đồng */','/* chậu */');
let extra=fs.readFileSync('extra.js','utf8'),rt=fs.readFileSync('runtime.js','utf8');
let th=fs.readFileSync(R+'themes.js','utf8');const hills=th.split('\n').find(l=>l.startsWith('const hills'));
const ck=fs.readFileSync(R+'clocks.js','utf8');const cay=ck.slice(ck.indexOf('const cayHoa'),ck.indexOf('const CK='));
let s=art+'\n'+extra+'\n'+hills+'\nconst PI=-Math.PI;\n'+cay;
const ids=[...s.matchAll(/ id="(\w+)"/g)].map(m=>m[1]).filter(x=>x!=='ck');
s=s.replace(/ id="(\w+)"/g,(m,i)=>i==='ck'?m:` id="tt-${i}"`).replace(/href="#(\w)/g,'href="#tt-$1').replace(/url\(#(\w)/g,'url(#tt-$1').replace('<use href="#${id}"','<use href="#tt-${id}"').replace(/font-family="Phudu,/g,'font-family="Paytone One,');
s=s.replace('</defs></svg>`;','${COC_()}${TIEN_()}</defs></svg>`;').replace('const COC=`','const COC_=()=>`').replace('const TIEN=`','const TIEN_=()=>`').replace('const DEFS=`','const DEFS=()=>`');
fs.writeFileSync('/home/user/ms-pu-classroom/tet.js',rt.replace('/*ART*/',()=>s));console.log(s.length,ids.join(' '));
