/* TREU.hien(xong) = một bạn nhỏ hiện ra trêu (đủ 10 trò mới lặp lại), nói xong thì gọi xong() · TREU.cat() = cất */
window.TREU=(()=>{
const TR=/*TR*/;
const GOC=new URL('../vuon/v/',document.currentScript.src).href,NH=window.VUON_NHOC,xao=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let H=null,tro=[],cau={},n=0,au=null,cat=null,hen=0,ke=0;
const host=()=>{if(H&&H.isConnected)return H;const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;z-index:2147482000;pointer-events:none';document.documentElement.appendChild(e);const s=e.attachShadow({mode:'open'});s.innerHTML='<div></div><style>@media(max-width:600px){.nh:not(.p-ngong){width:150px!important}}</style>';return H=s.firstChild},vo=()=>H&&H.getRootNode().host;
const cui=()=>{clearTimeout(hen);clearTimeout(ke);if(au){au.pause();au=null}if(cat){cat();cat=null}};
const lay=(l,w,loc)=>{const k=l+w;if(!cau[k]||!cau[k].length)cau[k]=xao(TR[l].map((t,i)=>i).filter(i=>TR[l][i][0]===w&&!TR[l][i][2]));const j=loc?cau[k].findIndex(i=>loc.test(TR[l][i][1])):0;return cau[k].splice(Math.max(0,j),1)[0]};
const vol=()=>{try{return Math.max(0,Math.min(1,+(localStorage.getItem('pu-fx-vol')||100)/100))}catch(e){return 1}};
return{cat:cui,hien(xong){cui();if(document.hidden)return;if(!tro.length)tro=xao(Object.keys(NH.TEN));const p=tro.shift(),l=['vi','en','en','vi'][n%4];let w='bg'[n%2],i;n++;
 const r=TR[l].findIndex(t=>t[2]===p);if(r>=0&&(/^(ngo|ngong|ca)$/.test(p)||n%3)){i=r;w=TR[l][r][0]}else i=lay(l,w,p==='cuoi'?/ha ha|hi hi|hee/i:null);
 const h=host();vo().style.display='';const a=au=new Audio(GOC+'tr-'+l+'-'+i+'.mp3');let da=0;const dien=d=>{if(da||au!==a)return;da=1;cat=NH.dien(h,p,w,TR[l][i][1],l,d,()=>THUONG.keu('nuoc'));
  hen=setTimeout(()=>{a.volume=vol();a.play().catch(()=>{})},NH.TRE[p]*1000);ke=setTimeout(()=>{if(au===a&&xong)xong()},(NH.TRE[p]+d+.3)*1000)};
 a.preload='auto';a.onloadedmetadata=()=>dien(isFinite(a.duration)?a.duration:2);setTimeout(()=>dien(2),700);a.load()}}})();
