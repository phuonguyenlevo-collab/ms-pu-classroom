/* Góc IELTS dùng chung nhạc khu vườn của web chính (../pu-music.js, window.PUM): cùng bài, cùng âm lượng, sang trang nào cũng phát tiếp.
   NHAC.button(nút)       gắn khung chỉnh nhạc (Phố IELTS, Phố Collocation)
   NHAC.taps(kêu, cửa)    bấm nút, link nào cũng có tiếng; NHAC.last = lúc vừa có tiếng khác nên không kêu chồng
   Đang đọc bài (thẻ audio) thì nhạc tự nhỏ lại. Trang có gọi button() phải nạp config.js, pu-chung.js, pu-music.js trước. */
window.NHAC=(function(){
const g=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* góc IELTS không nạp vuon.js (có hình riêng) nên chỉ báo cho PUM biết đang là vườn nào, sáng hay tối, có Tết không */
const VN={rau:['n-vuon','tn-vuon'],thu:['n-lang','tn-dong'],tao:['n-dong','tn-dong'],cam:['n-nang','tn-dong']},MUNG1=['2027-02-06','2028-01-26','2029-02-13','2030-02-03','2031-01-23'];
const tet=()=>{const t=g('pu-tet','auto');return t==='on'||t==='auto'&&MUNG1.some(m=>{const n=Math.round((Date.parse(m)-Date.now())/864e5);return n<=31&&n>=-14})};
if(!window.VUON){const fs=[];window.VUON={get vuon(){const v=VN[g('pu-vuon','rau')]||VN.rau;return{nhac:v[0],tn:v[1]}},get tet(){return tet()},get toi(){const t=document.documentElement.dataset.t;return t?t==='toi':/collo/.test(location.pathname)},
  onChange:f=>fs.push(f),volFx:v=>{if(v!==undefined)s('pu-fx-vol',Math.round(v));return +g('pu-fx-vol','100')||0},sfx(){}};
 new MutationObserver(()=>fs.forEach(f=>f())).observe(document.documentElement,{attributes:true,attributeFilter:['data-t']})}
let btn=null,box=null;
/* giọng đọc đang chạy thì nhạc nhỏ còn 1/3; không ghi đè mức chị đã chọn */
const live=new Set(),PL=HTMLMediaElement.prototype.play;let base=null;
/* máy tự chỉnh thì không được tính là người dùng chỉnh (pu-nhac-rieng), kẻo máy này thôi theo nhạc chị chọn cho cả web */
const em=f=>{const r=g('pu-nhac-rieng',null);f();try{r===null?localStorage.removeItem('pu-nhac-rieng'):s('pu-nhac-rieng',r)}catch(e){}};
const vol=v=>{const k=PUM.state.vol;em(()=>PUM.setVolume(v));return k};
function duck(){if(!window.PUM||!btn)return;const want=live.size>0&&PUM.on()&&box.hidden;
 if(want&&base===null){base=vol(PUM.state.vol*.4);s('pu-music-vol',base)}else if(!want&&base!==null){const b=base;base=null;vol(b)}}
HTMLMediaElement.prototype.play=function(){if(!live.has(this)){live.add(this);const f=()=>{live.delete(this);['pause','ended','error'].forEach(n=>this.removeEventListener(n,f));duck()};['pause','ended','error'].forEach(n=>this.addEventListener(n,f));duck()}return PL.apply(this,arguments)};
const ic='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 17.5V5.2l10-2v12.3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="6.4" cy="17.7" rx="3" ry="2.4" fill="currentColor"/><ellipse cx="16.4" cy="15.7" rx="3" ry="2.4" fill="currentColor"/></svg>';
function paint(){const on=PUM.on();btn.innerHTML=ic+'<span>Nhạc</span>';btn.classList.toggle('nh-on',on);btn.title=on?'Nhạc nền đang bật':'Nhạc nền đang tắt'}
function open(v){box.hidden=!v;btn.setAttribute('aria-expanded',v);duck();if(v){box.innerHTML=PUM.panelHTML();PUM.bindPanel(box);const r=btn.getBoundingClientRect(),w=box.offsetWidth,t=r.bottom+8;box.style.top=t+'px';box.style.maxHeight=innerHeight-t-10+'px';box.style.left=Math.max(10,Math.min(innerWidth-w-10,r.right-w))+'px'}}
function button(b){btn=b;b.classList.add('nh-b');b.setAttribute('aria-haspopup','true');b.setAttribute('aria-expanded','false');
 const st=document.createElement('style');st.textContent=`.nh-b{gap:6px}.nh-b.nh-on{background:var(--acc,var(--lamp))!important;color:var(--accT,#4a2c17)!important}
#nhac{--soft:var(--pill,#f3e3c6);--a2:#33796d;position:fixed;z-index:60;width:min(440px,calc(100vw - 20px));overflow:auto;padding:16px;border-radius:18px;background:var(--card,var(--paper));color:var(--ink);box-shadow:0 14px 44px #1b183566;font-size:1rem}#nhac[hidden]{display:none}[data-t=toi] #nhac input{accent-color:#ffcd7a}[data-t=toi] #nhac .pum-err{color:#ffb39c}`;document.head.append(st);
 box=document.createElement('div');box.id='nhac';box.hidden=true;box.setAttribute('role','group');box.setAttribute('aria-label','Chỉnh nhạc nền');document.body.append(box);
 b.onclick=()=>open(box.hidden);
 addEventListener('pointerdown',e=>{if(!box.hidden&&!box.contains(e.target)&&!b.contains(e.target))open(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){open(false);b.focus()}});
 let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;open(false)}});
 /* trình duyệt chỉ cho phát nhạc sau lần chạm đầu tiên; iPad chỉ nhận cú bấm trọn vẹn */
 const wake=()=>{removeEventListener('click',wake,true);if(PUM.on())em(()=>PUM.set(true))};addEventListener('click',wake,true);
 PUM.onChange(paint);paint();PUM.start();
 /* lấy vườn và nhạc mới nhất chị chọn ở trang chủ */
 if(window.CHUNG)CHUNG.tai()}
const api={last:-1e9,button,taps(tap,door){let x=0,y=0;addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY},true);
  addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button,a[href],summary,select,[data-h],[role=button],input[type=checkbox],input[type=radio]');if(!t||t.disabled||(e.detail&&Math.hypot(e.clientX-x,e.clientY-y)>8))return;const at=performance.now();
   setTimeout(()=>{if(api.last<at)(door&&t.matches('[data-h]')?door:tap)()},0)},true)}};
return api})();
