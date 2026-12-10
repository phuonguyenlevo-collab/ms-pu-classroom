import sys,os,re,json,shutil,subprocess,urllib.request
lid,src,title,brand,search,mn=sys.argv[1:7]
R='/home/user/ms-pu-classroom/bai/'+lid
os.makedirs(R+'/img',exist_ok=True);os.makedirs(R+'/audio',exist_ok=True)
e=open('engine.html',encoding='utf-8').read()
e=e.replace('__TITLE__',title).replace('__BRAND__',brand).replace('__SEARCH__',search).replace('__MIN__',mn).replace('__ID__',lid)
open(R+'/index.html','w',encoding='utf-8').write(e)
shutil.copy(src+'/data.js',R+'/data.js')
if not os.path.exists(R+'/audio.js'):open(R+'/audio.js','w').write('window.T_AUDIO=[];')
d=open(src+'/data.js',encoding='utf-8').read()
pat=re.compile(r'(\p{Extended_Pictographic}(?:️)?(?:‍\p{Extended_Pictographic}(?:️)?)*)') if False else None
import regex
ems=set(m.group(1) for m in regex.finditer(r'(\p{Extended_Pictographic}(?:️)?(?:‍\p{Extended_Pictographic}(?:️)?)*)',d))
def cp(s):
    a=[format(ord(c),'x') for c in s]
    return '-'.join(a if '200d' in a else [x for x in a if x!='fe0f'])
miss=[]
for em in ems:
    f=R+'/img/'+cp(em)+'.svg'
    if os.path.exists(f):continue
    p1='/home/user/ms-pu-classroom/bai/ErS1ZU2zAxdemEtmuzp4DU/img/'+cp(em)+'.svg'
    if os.path.exists(p1):shutil.copy(p1,f);continue
    try:
        urllib.request.urlretrieve('https://raw.githubusercontent.com/jdecked/twemoji/main/assets/svg/'+cp(em)+'.svg',f)
    except Exception as ex: miss.append((em,cp(em)))
print(len(ems),'emoji; missing',miss)
