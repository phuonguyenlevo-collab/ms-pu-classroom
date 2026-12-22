// Xuất câu cần thu giọng: node tools/shadow/speech.js > speech.json → python3 tools/giong/tts3.py speech.json ielts/shadow-audio → node tools/shadow/speech.js list
const fs=require('fs'),h=fs.readFileSync('ielts/shadow.html','utf8');global.window={};eval(fs.readFileSync('ielts/shadow-voc.js','utf8'));
const g=n=>h.match(new RegExp('const '+n+'=.*'))[0].replace('const ','var ');eval(g('sayOf'));eval(g('hsh'));
if(process.argv[2]==='list'){const L=fs.readdirSync('ielts/shadow-audio').filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4));fs.writeFileSync('ielts/shadow-audio.js','window.SHADOW_AUDIO="'+L.join(' ')+'";\n');console.log(L.length)}
else{const m={};for(const id in window.SHADOW_VOC)window.SHADOW_VOC[id].trim().split('\n').forEach(l=>{const a=l.split('|');for(const t of [a[2],a[6]])m[hsh(sayOf(t))]=sayOf(t)});console.log(JSON.stringify(Object.entries(m)))}
