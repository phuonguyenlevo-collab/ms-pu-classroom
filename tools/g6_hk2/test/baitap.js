require('./lib.js')({width:1366,height:768},async p=>{await p.emulateMedia({reducedMotion:'reduce'});await p.route('**/*.mp3',r=>r.abort());
await p.evaluate(()=>{__t.S.wait=0;__t.S.snd=false});
const r2=await p.evaluate(async()=>{const T=__t,$=q=>document.querySelector(q),out=[];
for(const s of T.SECS.filter(x=>x.items.length)){T.goSec(s.id);for(let i=0;i<s.items.length;i++){const it=s.items[i];const E=()=>document.getElementById(it.id);
 try{const el=E();if(it.type==='mcq')el.querySelectorAll('.opt')[it.a].click();else if(it.type==='pick')el.querySelectorAll('.pk')[it.a].click();else if(it.type==='tf')el.querySelectorAll('.tfb button')[it.a?0:1].click();
 else if(it.type==='input'){const x=el.querySelector('input');x.value=it.a[0];x.dispatchEvent(new Event('input',{bubbles:true}))}
 else if(it.type==='order'){const nz=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');let t=nz(it.a[0]);const rest=it.q.split(' / ').map((x,j)=>[nz(x),j]);const go=(t,R)=>{if(!R.length)return t===''?[]:null;for(const r of R){if(t.startsWith(r[0])){const z=go(t.slice(r[0].length),R.filter(q=>q!==r));if(z)return[r[1],...z]}}return null};const o=go(t,rest);if(!o)throw Error('order? '+t);for(const j of o)E().querySelector(`[data-x=ow][data-i="${j}"]`).click()}
 else if(it.type==='ul'){if(i===0&&!window.ulx)window.ulx=JSON.stringify(it);const k=(Array.isArray(it.a)?it.a:[it.a]);let ks=[];if(typeof k[0]==='number')ks=k.length===2?Array.from({length:k[1]-k[0]+1},(_,z)=>k[0]+z):k;for(const j of ks)E().querySelector(`[data-x=tok][data-i="${j}"]`).click()}
 const c=E().querySelector('[data-x=chk]');if(c&&!c.disabled)c.click();if(!T.S.res[it.id])out.push('bad '+it.id+' '+it.type+' '+T.S.res[it.id]+JSON.stringify(it).slice(0,200))}catch(e){out.push(it.id+' EX '+e.message)}
 $('[data-x2=fn]').click()}if(!T.starOf(s.id))out.push('nostar '+s.id)}
return {out:out.slice(0,15),n:out.length,ul:window.ulx,score:JSON.stringify(PU_GETSCORE())}});console.log(JSON.stringify(r2,null,1));
await p.evaluate(()=>{__t.S.view='key';__t.S.keyOn=true;__t.renderAll()});require('fs').writeFileSync('/tmp/key-'+(process.env.UN||'u07')+'.txt',await p.evaluate(()=>document.querySelector('#app').innerText));
})
