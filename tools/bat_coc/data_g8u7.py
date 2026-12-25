# Sinh bai/bat-coc/g8u7.js từ bảng Word form của bài Unit 7 lớp 8 (tools/g8_u7/c_learn.py → data.js). Soát: tập từ ở đây phải trùng bảng trong bài.
import json,os,re
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/bai/'
B='S8ktWAYL2PBzrZAmRQgcWe'
# gốc | động từ | danh từ | người | tính từ | trạng từ
FAM='''environment|−|environment|environmentalist|environmental|environmentally
protect|protect|protection|protector|protective|protectively
pollute|pollute|pollution · pollutant|−|polluted · polluting|−
danger|endanger|danger · endangerment|−|dangerous · endangered|dangerously
extinct|−|extinction|−|extinct|−
toxic|−|toxin · toxicity|−|toxic ≠ non-toxic|−
poison|poison|poison|−|poisonous|poisonously
harm|harm|harm|−|harmful ≠ harmless|harmfully
inhabit|inhabit|habitat · habitation|inhabitant|habitable|−
produce|produce|product · production|producer|productive|productively
reduce|reduce|reduction|−|reduced|−
recycle|recycle|recycling|−|recyclable · recycled|−
reuse|reuse|reuse|−|reusable|−
diverse|diversify|diversity|−|diverse|−
effect|affect|effect|−|effective|effectively
globe|globalise|globe · globalisation|−|global|globally
nature|−|nature|−|natural|naturally
conserve|conserve|conservation|−|−|−
consume|consume|consumption|consumer|−|−
waste|waste|waste|−|wasteful|wastefully
volunteer|volunteer|−|volunteer|voluntary|voluntarily
die|die|death|−|dead · deadly|−
reside|reside|residence|resident|residential|−'''
# nghĩa tiếng Anh ngắn (game không dùng tiếng Việt); @1 = động từ
EN='''environment|the natural world around us
environmentalist|a person who works to protect the environment
environmental|about the environment
environmentally|in a way connected with the environment
protect|keep someone or something safe
protection|keeping someone or something safe
protector|a person or thing that protects
protective|made or wanting to keep someone safe
protectively|in a way that shows you want to keep someone safe
pollute|make air, water or land dirty
pollution|dirty air, water or land
pollutant|something that makes air, water or land dirty
polluted|made dirty by pollution
polluting|making air, water or land dirty
endanger|put someone or something in danger
danger|the chance that something bad will happen
endangerment|putting someone or something in danger
dangerous|that can hurt you; not safe
endangered|in danger of disappearing for ever
dangerously|in a way that is not safe
extinction|when a kind of animal or plant no longer exists
extinct|no longer existing, like dinosaurs
toxin|a poison made by a living thing
toxicity|how poisonous something is
toxic|poisonous
non-toxic|not poisonous
poison@1|harm or kill with poison
poison|something that can make you very ill or kill you
poisonous|that can make you very ill or kill you
poisonously|in a poisonous way
harm@1|hurt or damage
harm|damage or injury
harmful|causing damage
harmless|not able to hurt or damage
harmfully|in a way that causes damage
inhabit|live in a place
habitat|the natural home of an animal or plant
habitation|living in a place
inhabitant|a person or animal that lives in a place
habitable|good enough to live in
produce|make or grow something
product|something that is made to be sold
production|the making or growing of things
producer|a person or company that makes or grows things
productive|making or doing a lot
productively|in a way that gets a lot done
reduce|make something smaller or less
reduction|making something smaller or less
reduced|made smaller or less
recycle|use old things to make new things
recycling|using old things to make new things
recyclable|that can be recycled
recycled|made from old, used things
reuse@1|use something again
reuse|using something again
reusable|that can be used again
diversify|add more different kinds
diversity|many different kinds of people or things
diverse|very different from each other
affect|make someone or something change
effect|a change that something causes
effective|working well
effectively|in a way that works well
globalise|make something spread around the world
globe|the world; a ball with a world map on it
globalisation|when countries become more connected
global|about the whole world
globally|all around the world
nature|plants, animals and everything not made by people
natural|coming from nature, not made by people
naturally|in a normal or natural way
conserve|protect something and not waste it
conservation|protecting nature and not wasting it
consume|use, eat or drink something
consumption|using, eating or drinking something
consumer|a person who buys or uses things
waste@1|use more than you need, or use badly
waste|things people throw away; bad use of something
wasteful|using more than you need
wastefully|in a way that uses more than you need
volunteer@1|offer to do something without being paid
volunteer|a person who works without being paid
voluntary|done because you want to, not for money
voluntarily|because you want to, not because you must
die|stop living
death|the end of life
dead|not alive
deadly|able to kill
reside|live in a place
residence|the place where someone lives
resident|a person who lives in a place
residential|with houses, not offices or factories'''
fam=[r.split('|') for r in FAM.split('\n')];wfm=dict(x.split('|') for x in EN.split('\n'))
sp=lambda c:{re.sub(r'\s*\(.*?\)','',w).strip() for w in re.split(r'<br>|·|≠',c)}-{'—','−',''}
s=open(R+B+'/data.js').read();m=re.search(r'"wf":\s*(\[\[)',s);wf=json.JSONDecoder().raw_decode(s[m.start(1):])[0]
for a,b in zip(wf,fam):
    assert (sp(a[0]),sp(a[1]),sp(a[2]),sp(a[3]))==(sp(b[2])|sp(b[3]),sp(b[1]),sp(b[4]),sp(b[5])),(a,b)
assert len(wf)==len(fam)
W={w for r in fam for c in r for w in sp(c)};assert W=={k.split('@')[0] for k in wfm},W^{k.split('@')[0] for k in wfm}
d={'id':'g8u7','title':'English 8 · Unit 7 · Environmental Protection','lesson':'g8-u7-environmental-protection','back':f'../{B}/','audio':f'../{B}/audio/','fam':fam,'wfm':wfm}
open(R+'bat-coc/g8u7.js','w').write('/* Bộ từ word form Unit 7 lớp 8 cho game Bắt cóc (sinh bằng tools/bat_coc/data_g8u7.py). Mỗi họ từ: [gốc, động từ, danh từ, người, tính từ, trạng từ] */\nwindow.BC_DATA='+json.dumps(d,ensure_ascii=False,indent=0)+';\n')
def hs(t):
    x=5381
    for c in t:x=((x*33)^ord(c))&0xffffffff
    o=''
    while x:o='0123456789abcdefghijklmnopqrstuvwxyz'[x%36]+o;x//=36
    return o
miss=[[hs(w),w] for w in sorted(W) if not os.path.exists(f'{R}{B}/audio/{hs(w)}.mp3')]
json.dump(miss,open('/tmp/g8miss.json','w'));print(len(fam),'họ',len(W),'từ; thiếu mp3:',miss)
