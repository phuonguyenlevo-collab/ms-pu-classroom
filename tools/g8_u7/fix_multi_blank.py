import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
A="""    if(it.q.includes('@@')&&!it.wide)stem=esc(it.q).replace('@@',inp)+"""
B="""    const nb=it.q.split('@@').length-1;
    if(nb>1&&!it.wide){const pa=String(a||'').split(/\\s*,\\s*/);let k=0;stem=esc(it.q).replace(/@@/g,()=>{const j=k++;return `<input class="inp w1${done?(r?' right':' wrong'):''}" data-x="inp" data-k="${j}" value="${esc(pa[j]||'')}" placeholder="(${j+1})" ${done?'readonly':''}>`})+(it.w?`<span class="hint">(${it.w})</span>`:'')}
    else if(it.q.includes('@@')&&!it.wide)stem=esc(it.q).replace('@@',inp)+"""
assert s.count(A)==1;s=s.replace(A,B)
C="""const q=t.closest('.q');S.ans[q.id]=t.value;save();"""
D="""const q=t.closest('.q');const ins=q.querySelectorAll('[data-x="inp"]');const multi=ins.length>1;S.ans[q.id]=multi?[...ins].map(x=>x.value.trim()).join(', '):t.value;save();"""
assert s.count(C)==1;s=s.replace(C,D)
E="""c.disabled=!t.value.trim()||t.value.trim()===it.lead}"""
F="""c.disabled=multi?[...ins].some(x=>!x.value.trim()):(!t.value.trim()||t.value.trim()===it.lead)}"""
assert s.count(E)==1;s=s.replace(E,F)
open(p,'w',encoding='utf-8').write(s);print('ok')
