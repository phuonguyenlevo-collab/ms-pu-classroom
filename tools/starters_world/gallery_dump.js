/* Gom mọi câu cần thu giọng của Art Gallery (Starters + Movers + Flyers) → JSON.  node tools/starters_world/gallery_dump.js /tmp/ga.json */
const fs=require('fs'),vm=require('vm'),path=require('path'),D=path.join(__dirname,'../../bai/starters-world/'),S=new Set();
for(const w of ['starters','movers','flyers']){const c={location:{search:'?w='+w}};c.window=c;vm.createContext(c);for(const f of ['','2','-movers','-flyers'])vm.runInContext(fs.readFileSync(D+'gallery-data'+f+'.js','utf8'),c);c.GA_SPEECH().forEach(t=>S.add(t))}
fs.writeFileSync(process.argv[2],JSON.stringify([...S]));console.log(S.size,'câu');
