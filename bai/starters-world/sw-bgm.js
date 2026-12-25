/* 🎵 NHẠC NỀN RIÊNG CỦA THẾ GIỚI GAME (25/12 chị dặn): mỗi game / mỗi map một bản nhạc, không dùng nhạc chung của web.
   Nhạc tự soạn, phát bằng Web Audio (không cần file mp3): vui tươi cho nhà hàng / siêu thị / thị trấn,
   rùng rợn cho rừng đêm và trường cũ có ma, nhạc đảo, nhạc đền cổ, nhạc nông trại, nhạc vũ trụ…
   - Nút 🎵 trên thanh trên cùng → khung chỉnh: bật/tắt + thanh âm lượng 0–100% (localStorage <kp>bgm = on|tat, <kp>bgm-vol).
   - Khi nhân vật đang nói, nhạc tự nhỏ lại để HS nghe rõ.
   - window.SW_BGM.play(id) / .stop() / .render(id,sec) (bản demo) / .THEMES */
(function(){
const NOTE={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
const midi=s=>{const m=/^([A-G][#b]?)(-?\d)$/.exec(s);return m?12*(+m[2]+1)+NOTE[m[1]]:null};
const hz=m=>440*Math.pow(2,(m-69)/12);
function chord(sym){const m=/^([A-G][#b]?)(m7|maj7|m|7|sus)?$/.exec(sym);const r=NOTE[m[1]];const q=m[2]||'';
 const iv=q==='m'?[0,3,7]:q==='7'?[0,4,7,10]:q==='m7'?[0,3,7,10]:q==='maj7'?[0,4,7,11]:q==='sus'?[0,5,7]:[0,4,7];return iv.map(x=>x+r)}
const toks=s=>s.trim().split(/\s+/);

/* ---------------- nhạc cụ (tổng hợp) ---------------- */
function mkInst(ac,out,rev,noise){
 const env=(g,t,a,peak,d,rel)=>{g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setTargetAtTime(0.0001,t+a+d,rel)};
 const o=(type,f,t,end)=>{const x=ac.createOscillator();x.type=type;x.frequency.setValueAtTime(f,t);x.start(t);x.stop(end);return x};
 const send=(node,amt)=>{if(amt&&rev){const s=ac.createGain();s.gain.value=amt;node.connect(s);s.connect(rev)}};
 const nz=(t,dur)=>{const b=ac.createBufferSource();b.buffer=noise;b.start(t,Math.random()*1.5);b.stop(t+dur);return b};
 const voice=(t,v,a,d,rel,wet)=>{const g=ac.createGain();env(g,t,a,v,d,rel);g.connect(out);send(g,wet);return g};
 return {
  pluck(t,f,d,v){const g=voice(t,v*.55,.004,.05,.22,.15);o('triangle',f,t,t+1.4).connect(g);const h=ac.createGain();h.gain.value=.25;h.connect(g);o('sine',f*2,t,t+1.4).connect(h)},
  uke(t,f,d,v){const g=voice(t,v*.32,.003,.03,.16,.1);const lp=ac.createBiquadFilter();lp.frequency.value=2400;lp.connect(g);o('sawtooth',f,t,t+1).connect(lp)},
  mallet(t,f,d,v){const g=voice(t,v*.6,.003,.02,.18,.2);o('sine',f,t,t+1.2).connect(g);const h=ac.createGain();h.gain.value=.12;h.connect(g);o('sine',f*4,t,t+.4).connect(h)},
  bell(t,f,d,v){const g=voice(t,v*.4,.003,.05,.55,.45);o('sine',f,t,t+3).connect(g);const h=ac.createGain();h.gain.value=.22;h.connect(g);o('sine',f*3,t,t+1.5).connect(h)},
  box(t,f,d,v){const g=voice(t,v*.33,.002,.04,.5,.6);o('sine',f,t,t+3).connect(g);o('sine',f*1.007,t,t+3).connect(g);const h=ac.createGain();h.gain.value=.15;h.connect(g);o('sine',f*4.02,t,t+1).connect(h)},
  steel(t,f,d,v){const g=voice(t,v*.42,.004,.06,.22,.2);const x=o('sine',f*1.03,t,t+1.5);x.frequency.exponentialRampToValueAtTime(f,t+.05);x.connect(g);const h=ac.createGain();h.gain.value=.3;h.connect(g);o('sine',f*2.01,t,t+1).connect(h);const h3=ac.createGain();h3.gain.value=.12;h3.connect(g);o('sine',f*3.02,t,t+.6).connect(h3)},
  koto(t,f,d,v){const g=voice(t,v*.42,.003,.05,.45,.35);const lp=ac.createBiquadFilter();lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+.6);lp.connect(g);const x=o('sawtooth',f*.985,t,t+2.5);x.frequency.exponentialRampToValueAtTime(f,t+.08);x.connect(lp)},
  bass(t,f,d,v){const g=voice(t,v*.75,.01,d*.6,.12,0);const lp=ac.createBiquadFilter();lp.frequency.value=520;lp.connect(g);o('triangle',f,t,t+d+.8).connect(lp);const s=ac.createGain();s.gain.value=.5;s.connect(g);o('sine',f,t,t+d+.8).connect(s)},
  pizz(t,f,d,v){const g=voice(t,v*.6,.003,.02,.12,.15);const lp=ac.createBiquadFilter();lp.frequency.value=1200;lp.connect(g);o('triangle',f,t,t+.8).connect(lp)},
  lead(t,f,d,v){const g=voice(t,v*.17,.006,d*.7,.06,.1);const lp=ac.createBiquadFilter();lp.frequency.value=2600;lp.connect(g);o('square',f,t,t+d+.5).connect(lp)},
  chip(t,f,d,v){const g=voice(t,v*.13,.002,d*.6,.04,.05);o('square',f,t,t+d+.3).connect(g)},
  whistle(t,f,d,v){const g=voice(t,v*.3,.06,d*.8,.12,.4);const x=o('sine',f,t,t+d+1);const l=o('sine',5.5,t,t+d+1);const lg=ac.createGain();lg.gain.value=f*.006;l.connect(lg);lg.connect(x.frequency);x.connect(g)},
  pad(t,f,d,v){const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.09,t+Math.min(.8,d*.4));g.gain.setValueAtTime(v*.09,t+d*.85);g.gain.linearRampToValueAtTime(0.0001,t+d+.9);g.connect(out);send(g,.5);
   const lp=ac.createBiquadFilter();lp.frequency.value=950;lp.connect(g);[-8,8].forEach(c=>{const x=o('sawtooth',f,t,t+d+1);x.detune.value=c;x.connect(lp)})},
  drone(t,f,d,v){const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.16,t+1.2);g.gain.setValueAtTime(v*.16,t+d-.5);g.gain.linearRampToValueAtTime(0.0001,t+d+1);g.connect(out);send(g,.3);
   const lp=ac.createBiquadFilter();lp.frequency.value=260;lp.Q.value=4;lp.connect(g);const l=o('sine',.15,t,t+d+1);const lg=ac.createGain();lg.gain.value=120;l.connect(lg);lg.connect(lp.frequency);o('sawtooth',f,t,t+d+1).connect(lp);o('sawtooth',f*1.5,t,t+d+1).connect(lp)},
  gong(t,f,d,v){const g=voice(t,v*.35,.01,.2,1.6,.6);[1,2.41,3.9].forEach((k,i)=>{const h=ac.createGain();h.gain.value=[1,.4,.2][i];h.connect(g);o('sine',f*k,t,t+7).connect(h)})},
  kick(t,f,d,v){const g=voice(t,v*.9,.002,.02,.09,0);const x=o('sine',130,t,t+.4);x.frequency.exponentialRampToValueAtTime(42,t+.13);x.connect(g)},
  heart(t,f,d,v){[0,.22].forEach((k,i)=>{const g=voice(t+k,v*(i?.6:.9),.003,.03,.1,0);const x=o('sine',70,t+k,t+k+.4);x.frequency.exponentialRampToValueAtTime(38,t+k+.15);x.connect(g)})},
  snare(t,f,d,v){const g=voice(t,v*.35,.002,.01,.06,.1);const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1900;bp.connect(g);nz(t,.3).connect(bp)},
  clap(t,f,d,v){[0,.012,.025].forEach(k=>{const g=voice(t+k,v*.25,.001,.005,.04,.15);const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1300;bp.connect(g);nz(t+k,.2).connect(bp)})},
  hat(t,f,d,v){const g=voice(t,v*.16,.001,.005,.018,0);const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=7500;hp.connect(g);nz(t,.1).connect(hp)},
  shaker(t,f,d,v){const g=voice(t,v*.09,.012,.01,.03,0);const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=5200;hp.connect(g);nz(t,.15).connect(hp)},
  wood(t,f,d,v){const g=voice(t,v*.4,.001,.01,.03,.2);const x=o('sine',f||950,t,t+.2);x.frequency.exponentialRampToValueAtTime((f||950)*.7,t+.05);x.connect(g)},
  wind(t,f,d,v){const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.22,t+d*.45);g.gain.linearRampToValueAtTime(0.0001,t+d);g.connect(out);send(g,.4);
   const bp=ac.createBiquadFilter();bp.type='bandpass';bp.Q.value=6;bp.frequency.setValueAtTime(300,t);bp.frequency.linearRampToValueAtTime(900,t+d*.5);bp.frequency.linearRampToValueAtTime(350,t+d);bp.connect(g);nz(t,d+.1).connect(bp)},
  owl(t,f,d,v){[0,.55].forEach(k=>{const g=voice(t+k,v*.22,.08,.18,.12,.6);const x=o('sine',430,t+k,t+k+.8);x.frequency.linearRampToValueAtTime(370,t+k+.35);x.connect(g)})},
  cricket(t,f,d,v){for(let i=0;i<5;i++){const k=t+i*.045;const g=voice(k,v*.05,.002,.01,.008,.2);o('sine',4600,k,k+.05).connect(g)}},
  creak(t,f,d,v){const g=voice(t,v*.12,.1,.6,.3,.5);const lp=ac.createBiquadFilter();lp.frequency.value=700;lp.Q.value=8;lp.connect(g);const x=o('sawtooth',95,t,t+1.6);x.frequency.linearRampToValueAtTime(70,t+1.2);x.connect(lp)},
  whoosh(t,f,d,v){const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.15,t+d*.5);g.gain.linearRampToValueAtTime(0.0001,t+d);g.connect(out);send(g,.6);const hp=ac.createBiquadFilter();hp.type='bandpass';hp.frequency.setValueAtTime(2000,t);hp.frequency.linearRampToValueAtTime(500,t+d);hp.connect(g);nz(t,d+.1).connect(hp)}
 }}

/* ---------------- các bản nhạc ----------------
   ch: hợp âm mỗi ô nhịp · tr: các bè {i nhạc cụ, k kiểu (mel|bass|comp|arp|hit|rand), p mẫu 16 nốt/ô nhịp (. = nghỉ), o quãng tám, v âm lượng} */
const T={
 town:{n:'Thị trấn · vui tươi',bpm:116,rev:.18,ch:'C G Am F C G Am F',tr:[
  {i:'bell',k:'mel',v:.9,p:'E5 . G5 . C6 . G5 . E5 . . . D5 . E5 . D5 . . . B4 . D5 . G5 . . . F5 . D5 . C5 . E5 . A5 . G5 . E5 . . . C5 . D5 . F5 . E5 . D5 . C5 . A4 . . . . . . . E5 . G5 . C6 . D6 . E6 . . . D6 . C6 . B5 . . . G5 . A5 . B5 . . . A5 . G5 . A5 . G5 . E5 . C5 . D5 . E5 . G5 . . . F5 . A5 . G5 . F5 . E5 . D5 . C5 . . .'},
  {i:'bass',k:'bass',o:2,p:'R . . . 5 . . . R . . . 5 . 8 .'},{i:'uke',k:'comp',o:4,p:'. . x . . . x . . . x . . . x x'},
  {i:'kick',k:'hit',p:'x . . . . . . . x . . . . . . .'},{i:'clap',k:'hit',p:'. . . . x . . . . . . . x . . .'},{i:'shaker',k:'hit',p:'. x . x . x . x . x . x . x . x'}]},
 resto:{n:'Nhà hàng · tươi sáng',bpm:98,rev:.2,ch:'F Dm Gm C F Dm Gm C',tr:[
  {i:'mallet',k:'mel',v:.95,p:'A5 . . C6 . A5 . F5 . . G5 . A5 . . . F5 . . A5 . F5 . D5 . . E5 . F5 . . . D5 . G5 . A#5 . A5 . G5 . F5 . D5 . . . E5 . G5 . C6 . A#5 . G5 . E5 . C5 . . . A5 . . C6 . D6 . C6 . . A5 . F5 . . . F5 . . A5 . D6 . A5 . . F5 . D5 . . . D5 . G5 . A#5 . D6 . C6 . A#5 . A5 . . . G5 . E5 . C5 . E5 . G5 . . . . . . .'},
  {i:'bass',k:'bass',o:2,p:'R . . . 3 . . . 5 . . . 3 . . .'},{i:'pluck',k:'comp',o:4,v:.7,p:'. . x . . x . . . . x . . x . .'},
  {i:'hat',k:'hit',p:'. . x . . . x x . . x . . . x .'},{i:'kick',k:'hit',v:.6,p:'x . . . . . . . x . . . . . . .'},{i:'snare',k:'hit',v:.5,p:'. . . . x . . . . . . . x . . .'}]},
 mart:{n:'Siêu thị · sôi động',bpm:124,rev:.15,ch:'G Em C D',tr:[
  {i:'lead',k:'mel',p:'B4 . D5 . G5 . D5 . B4 . D5 . G5 . A5 . B5 . . . G5 . E5 . G5 . . . E5 . D5 . E5 . G5 . C6 . G5 . E5 . G5 . A5 . G5 . F#5 . . . A5 . . . D6 . C6 . A5 . F#5 .'},
  {i:'bass',k:'bass',o:2,p:'R . R . 5 . R . R . R . 5 . 8 .'},{i:'uke',k:'comp',o:4,v:.8,p:'. . x . . . x . . . x . . . x .'},
  {i:'kick',k:'hit',p:'x . . . x . . . x . . . x . . .'},{i:'clap',k:'hit',p:'. . . . x . . . . . . . x . . .'},{i:'hat',k:'hit',p:'. . x . . . x . . . x . . . x .'}]},
 island:{n:'Hòn đảo · nhạc biển',bpm:104,rev:.22,ch:'D A Bm G',tr:[
  {i:'steel',k:'mel',p:'F#5 . A5 . D6 . . A5 . F#5 . A5 . . . . E5 . A5 . C#6 . . A5 . E5 . C#5 . . . . D5 . F#5 . B5 . . F#5 . D5 . F#5 . A5 . B5 . . . G5 . B5 . A5 . F#5 . E5 . . .'},
  {i:'bass',k:'bass',o:2,p:'R . . . . . R . R . . . 5 . . .'},{i:'mallet',k:'comp',o:4,v:.6,p:'. . x . . . x . . . x . . . x .'},
  {i:'shaker',k:'hit',p:'x x x x x x x x x x x x x x x x'},{i:'wood',k:'hit',v:.6,p:'. . . . . . . x . . . . . . . .'},{i:'kick',k:'hit',v:.5,p:'x . . . . . . . x . . . . . . .'}]},
 farm:{n:'Nông trại · đồng quê',bpm:118,rev:.15,ch:'G C G D',tr:[
  {i:'whistle',k:'mel',p:'D5 . . . G5 . . . B5 . A5 . G5 . . . E5 . . . G5 . . . C6 . B5 . A5 . . . B5 . . . D6 . B5 . A5 . G5 . A5 . . . F#5 . . . A5 . . . D5 . . . . . . .'},
  {i:'pluck',k:'arp',o:4,v:.7,p:'0 1 2 0 1 2 0 1 0 1 2 0 1 2 0 1'},{i:'bass',k:'bass',o:2,p:'R . . . 5 . . . R . . . 5 . . .'},
  {i:'snare',k:'hit',v:.4,p:'. . . . x . . . . . . . x . . .'},{i:'shaker',k:'hit',p:'. . x . . . x . . . x . . . x .'}]},
 temple:{n:'Đền cổ · Á Đông',bpm:72,rev:.45,ch:'D Bm G Asus',tr:[
  {i:'whistle',k:'mel',v:.8,p:'A5 . . . . . . . B5 . A5 . F#5 . . . E5 . . . . . . . D5 . . . . . . . F#5 . . . A5 . . . B5 . . . D6 . . . B5 . . . A5 . . . . . . . . . . .'},
  {i:'koto',k:'arp',o:4,p:'0 . 1 . 2 . 4 . 3 . 2 . 1 . . .'},{i:'gong',k:'hit',o:2,n:'D2',every:4,p:'x . . . . . . . . . . . . . . .'},
  {i:'wood',k:'hit',v:.5,p:'. . . . . . . . x . . . . . x .'}]},
 forest:{n:'Rừng đêm · rùng rợn',bpm:66,rev:.6,ch:'Dm Bb Gm A',tr:[
  {i:'drone',k:'hit',n:'D2',every:2,dur:8,p:'x . . . . . . . . . . . . . . .'},{i:'pad',k:'comp',o:3,v:.8,dur:.95,p:'x . . . . . . . . . . . . . . .'},
  {i:'box',k:'rand',set:'D5 F5 G5 A5 C6 D6 F6',prob:.16,step:2},{i:'wind',k:'hit',every:2,dur:5,p:'. . . . . . . . x . . . . . . .'},
  {i:'owl',k:'hit',every:4,p:'. . . . . . x . . . . . . . . .'},{i:'cricket',k:'rand',set:'A5',prob:.12,step:1}]},
 ghost:{n:'Trường cũ có ma · hộp nhạc ma',bpm:80,rev:.65,ch:'Em Am B7 Em',tr:[
  {i:'box',k:'mel',p:'E5 . . G5 . . B5 . . A5 . . G5 . . . C6 . . B5 . . A5 . . E5 . . . . . . D#5 . . F#5 . . A5 . . B5 . . A5 . . F#5 G5 . . F#5 . . E5 . . . . . . . . .'},
  {i:'heart',k:'hit',v:.8,p:'x . . . . . . . x . . . . . . .'},{i:'drone',k:'hit',n:'E2',every:2,dur:8,p:'x . . . . . . . . . . . . . . .'},
  {i:'wind',k:'hit',every:4,dur:6,p:'. . . . x . . . . . . . . . . .'},{i:'creak',k:'hit',every:4,p:'. . . . . . . . . . . . x . . .'}]},
 space:{n:'Vũ trụ · huyền ảo',bpm:88,rev:.55,ch:'Am F C G',tr:[
  {i:'pad',k:'comp',o:3,dur:.95,p:'x . . . . . . . . . . . . . . .'},{i:'bell',k:'arp',o:4,v:.55,p:'0 1 2 4 2 1 0 1 0 1 2 4 5 4 2 1'},
  {i:'bass',k:'bass',o:1,dur:8,p:'R . . . . . . . . . . . . . . .'},{i:'box',k:'rand',set:'E6 G6 A6 C7 D7',prob:.08,step:2},
  {i:'whoosh',k:'hit',every:4,dur:3,p:'x . . . . . . . . . . . . . . .'}]},
 action:{n:'Phiêu lưu · hành động',bpm:140,rev:.1,ch:'C Ab Bb C',tr:[
  {i:'chip',k:'mel',p:'C5 . C5 . G5 . . . E5 . G5 . C6 . . . C6 . . . G#5 . . . D#5 . G#5 . C6 . . . D6 . . . A#5 . F5 . D5 . F5 . A#5 . D6 . E6 . . . C6 . G5 . E5 . G5 . C6 . . .'},
  {i:'bass',k:'bass',o:2,p:'R . R . R . R . R . R . 5 . 8 .'},{i:'kick',k:'hit',p:'x . . . x . . . x . . . x . . .'},
  {i:'snare',k:'hit',p:'. . . . x . . . . . . . x . x .'},{i:'hat',k:'hit',p:'x . x . x . x . x . x . x . x .'}]},
 detective:{n:'Thám tử · rón rén',bpm:92,rev:.25,ch:'Am Am Dm E',tr:[
  {i:'pizz',k:'mel',p:'A4 . . C5 . . E5 . D#5 . E5 . . . . . A4 . . C5 . . E5 . F5 . E5 . C5 . . . D5 . . F5 . . A5 . G#5 . A5 . . . . . B4 . . D5 . . E5 . F5 . E5 . D5 . B4 .'},
  {i:'bass',k:'bass',o:2,p:'R . . . 3 . . . 5 . . . 3 . . .'},{i:'hat',k:'hit',v:.7,p:'. . x . . . x . . . x . . . x .'},{i:'clap',k:'hit',v:.5,p:'. . . . x . . . . . . . x . . .'}]},
 calm:{n:'Bệnh viện · nhẹ nhàng',bpm:88,rev:.4,ch:'C Am F G',tr:[
  {i:'bell',k:'arp',o:4,v:.7,p:'0 . 1 . 2 . 1 . 0 . 1 . 2 . 4 .'},{i:'pad',k:'comp',o:3,v:.7,dur:.95,p:'x . . . . . . . . . . . . . . .'},
  {i:'bass',k:'bass',o:2,dur:4,p:'R . . . . . . . 5 . . . . . . .'}]}
};
/* game → nhạc (Adventure Camp: mỗi level 1 bản) */
const GAME={restaurant:'resto',market:'mart',fashion:'mart',farm:'farm',bus:'town',doctor:'calm',detective:'detective',
 princess:'action',run:'action',race:'action',frog:'island',fish:'island',adventure:['forest','island','temple','farm','ghost','space']};

/* ---------------- máy phát ---------------- */
function build(ac,dest){const master=ac.createGain();master.connect(dest);
 const len=ac.sampleRate*2.6,ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 const rev=ac.createConvolver();rev.buffer=ir;const wet=ac.createGain();rev.connect(wet);wet.connect(master);
 const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 return {master,wet,I:mkInst(ac,master,rev,nb)}}
function schedule(th,I,t0,from,to,step){ // lên lịch các nốt trong khoảng bước [from,to)
 const chs=toks(th.ch).map(chord);const nb=chs.length;
 for(let s=from;s<to;s++){const bar=Math.floor(s/16),st=s%16,t=t0+s*step,C=chs[bar%nb];
  for(const tr of th.tr){const v=tr.v||1,P=toks(tr.p||'x');const inst=I[tr.i];if(!inst)continue;
   if(tr.k==='mel'){const tk=P[s%P.length];if(tk!=='.'){const m=midi(tk);if(m!=null){let L=1;while(P[(s+L)%P.length]==='.'&&L<4)L++;inst(t,hz(m),L*step,v)}}}
   else if(tr.k==='bass'){const tk=P[st];if(tk!=='.'){const r=C[0]+12*((tr.o||2)+1);const m=tk==='R'?r:tk==='3'?r+(C[1]-C[0]):tk==='5'?r+(C[2]-C[0]):tk==='8'?r+12:r;inst(t,hz(m),(tr.dur||1)*step*2,v)}}
   else if(tr.k==='comp'){if(P[st]==='x'){const base=12*((tr.o||4)+1);C.slice(0,3).forEach(x=>inst(t,hz(base+x),tr.dur?tr.dur*16*step:step*1.5,v*.6))}}
   else if(tr.k==='arp'){const tk=P[st];if(tk!=='.'){const i=+tk,n=C.length,base=12*((tr.o||4)+1);inst(t,hz(base+C[i%n]+12*Math.floor(i/n)),step*2,v)}}
   else if(tr.k==='hit'){if(tr.every&&bar%tr.every)continue;if(P[st]==='x')inst(t,tr.n?hz(midi(tr.n)):0,tr.dur||step*2,v)}
   else if(tr.k==='rand'){if(st%(tr.step||1)===0&&Math.random()<tr.prob){const set=toks(tr.set);inst(t,hz(midi(set[Math.random()*set.length|0])),step*3,v)}}}}}

let ac=null,G=null,cur=null,timer=null,pos=0,t0=0,duck=1;
const KP=(window.SW_CFG&&window.SW_CFG.kp)||'sw-';
let on=localStorage.getItem(KP+'bgm')!=='tat';let vol=+(localStorage.getItem(KP+'bgm-vol')||(localStorage.getItem(KP+'bgm')==='nho'?30:60));if(!(vol>=0&&vol<=100))vol=60;
/* 25/12: chị thấy vẫn lớn → âm lượng theo đường cong (kéo nhỏ là nhỏ hẳn), 100% chỉ còn ≈ mức 40% cũ */
const gainNow=()=>on?Math.pow(vol/100,2)*.38*duck:0;
function ensure(){if(ac)return true;try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return false}G=build(ac,ac.destination);G.master.gain.value=0;return true}
function tick(){if(!cur||!ac)return;const th=T[cur],step=60/th.bpm/4;const ahead=ac.currentTime+.35;
 while(t0+pos*step<ahead){schedule(th,G.I,t0,pos,pos+1,step);pos++}}
function play(id){if(!T[id])id='town';if(cur===id&&timer)return;stop(true);cur=id;if(!on||!ensure())return;
 if(ac.state!=='running')ac.resume();G.wet.gain.value=T[id].rev||.2;const now=ac.currentTime;G.master.gain.cancelScheduledValues(now);G.master.gain.setValueAtTime(0.0001,now);G.master.gain.linearRampToValueAtTime(gainNow(),now+1.2);
 pos=0;t0=now+.08;timer=setInterval(tick,90);tick()}
function stop(keep){clearInterval(timer);timer=null;if(ac&&G){const now=ac.currentTime;G.master.gain.cancelScheduledValues(now);G.master.gain.setValueAtTime(G.master.gain.value,now);G.master.gain.linearRampToValueAtTime(0.0001,now+.4)}
 if(!keep)cur=null;
 /* tạo đồ thị mới cho bản sau để nốt cũ không chồng lên */
 if(ac&&G){const old=G;setTimeout(()=>{try{old.master.disconnect()}catch(e){}},600);G=build(ac,ac.destination);G.master.gain.value=0}}
function setDuck(on){duck=on?.25:1;if(ac&&G&&timer){const now=ac.currentTime;G.master.gain.cancelScheduledValues(now);G.master.gain.setTargetAtTime(gainNow(),now,.15)}}
function ramp(){if(ac&&G&&timer){const now=ac.currentTime;G.master.gain.cancelScheduledValues(now);G.master.gain.setTargetAtTime(Math.max(gainNow(),.0001),now,.08)}}
function setOn(b){on=!!b;localStorage.setItem(KP+'bgm',on?'on':'tat');const id=cur;if(!on){stop(true)}else if(id){if(timer)ramp();else{cur=null;play(id)}}label()}
function setVolume(v){vol=Math.max(0,Math.min(100,Math.round(v)));localStorage.setItem(KP+'bgm-vol',vol);if(!on&&vol>0){setOn(true);return}ramp();label()}
function setMode(m){if(m==='tat')setOn(false);else{if(m==='nho')vol=30;if(m==='to')vol=60;localStorage.setItem(KP+'bgm-vol',vol);setOn(true)}}
/* bản demo: dựng nhạc ra AudioBuffer (OfflineAudioContext) */
async function render(id,sec){const th=T[id];const oac=new OfflineAudioContext(2,44100*sec,44100);const g=build(oac,oac.destination);g.master.gain.value=.6;g.wet.gain.value=th.rev||.2;
 const step=60/th.bpm/4;schedule(th,g.I,.05,0,Math.floor((sec-.5)/step),step);const b=await oac.startRendering();return b}

/* ---------------- nút trên thanh + nối vào thế giới game ---------------- */
const EN=!!(window.SW_CFG&&SW_CFG.en); /* game toàn tiếng Anh (Bắt cóc word form) */
function label(){const b=document.getElementById('bBgm');if(b)b.textContent=on?(vol>0?(EN?'🎵 Music ':'🎵 Nhạc ')+vol+'%':(EN?'🔈 Music 0%':'🔈 Nhạc 0%')):(EN?'🔇 Music off':'🔇 Nhạc tắt');const q=document.getElementById('bgmPop');if(q){q.querySelector('[data-on]').textContent=on?(EN?'🔇 Turn off':'🔇 Tắt nhạc'):(EN?'🎵 Turn on':'🎵 Bật nhạc');q.querySelector('b').textContent=vol+'%';q.querySelector('input').value=vol}}
function pop(b){let q=document.getElementById('bgmPop');if(q){q.parentNode.removeChild(q);return}
 q=document.createElement('div');q.id='bgmPop';const r=b.getBoundingClientRect();
 q.style.cssText=`position:fixed;z-index:9999;top:${r.bottom+8}px;left:${Math.max(8,Math.min(innerWidth-298,r.left+r.width/2-145))}px;width:290px;box-sizing:border-box;background:#fffbe9;border:4px solid #3a1f12;border-radius:18px;box-shadow:5px 6px 0 #3a1f12;padding:12px 14px;font:700 15px 'Be Vietnam Pro',system-ui,sans-serif;color:#3a1f12`;
 q.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span>${EN?'🎵 Game music':'🎵 Nhạc nền game'}</span><button data-x style="border:0;background:none;font-size:20px;cursor:pointer">✕</button></div>`+
  `<div style="display:flex;align-items:center;gap:8px"><span>🔈</span><input type="range" min="0" max="100" step="5" style="flex:1;accent-color:#e8590c;height:28px"><span>🔊</span><b style="min-width:44px;text-align:right"></b></div>`+
  `<div style="display:flex;gap:6px;margin-top:8px">${[25,50,75,100].map(v=>`<button data-v="${v}" style="flex:1;border:3px solid #3a1f12;border-radius:10px;background:#ffecc5;font:800 13px inherit;padding:5px 0;cursor:pointer">${v}%</button>`).join('')}</div>`+
  `<button data-on style="width:100%;margin-top:8px;border:3px solid #3a1f12;border-radius:12px;background:#ffd23f;font:800 14px inherit;padding:7px;cursor:pointer"></button>`+
  `<div style="font-weight:500;font-size:12px;margin-top:6px;opacity:.75">${EN?'The music gets quieter when someone speaks.':'Nhân vật nói thì nhạc tự nhỏ lại.'}</div>`;
 document.body.appendChild(q);const inp=q.querySelector('input');inp.oninput=()=>setVolume(+inp.value);
 q.onclick=e=>{const t=e.target;if(t.closest('[data-x]'))q.parentNode.removeChild(q);else if(t.dataset.v)setVolume(+t.dataset.v);else if(t.closest('[data-on]'))setOn(!on)};
 const away=e=>{if(!document.getElementById('bgmPop')){document.removeEventListener('pointerdown',away,true);return}if(!q.contains(e.target)&&e.target!==b){q.parentNode&&q.parentNode.removeChild(q);document.removeEventListener('pointerdown',away,true)}};
 setTimeout(()=>document.addEventListener('pointerdown',away,true),0);label()}
function themeFor(id,lv){const g=GAME[id];return Array.isArray(g)?g[lv]||g[0]:g||'town'}
function hook(){const SW=window.SW;if(!SW||SW.__bgm)return;SW.__bgm=1;
 const top=document.getElementById('bVoice');if(top&&!document.getElementById('bBgm')){const b=document.createElement('button');b.className='pb';b.id='bBgm';b.title='Nhạc nền của game: chỉnh to nhỏ';top.after(b);label();
  b.onclick=()=>pop(b)}
 const P=SW.play;if(P)SW.play=function(id,lv){const r=P.apply(this,arguments);play(themeFor(id,lv||0));return r};
 const Y=SW.say;if(Y)SW.say=function(){setDuck(true);const p=Y.apply(this,arguments);Promise.resolve(p).then(()=>setDuck(false),()=>setDuck(false));return p};
 const obs=()=>{const s=document.body.dataset.scr;if(s==='world')play('town')};new MutationObserver(obs).observe(document.body,{attributes:true,attributeFilter:['data-scr']});
 const go=()=>{document.removeEventListener('pointerdown',go,true);if(!cur){if(document.body.dataset.scr==='world'||!SW.cur)play('town')}else if(!timer)play(cur)};document.addEventListener('pointerdown',go,true);
 document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()})}
window.SW_BGM={play,stop,render,THEMES:T,GAME,setMode,setOn,setVolume,setDuck,pop,get mode(){return on?'on':'tat'},get volume(){return vol}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else setTimeout(hook,0);
})();
