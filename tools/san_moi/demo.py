# Gom bản chơi thử (artifact nhiều file, giọng nhúng sẵn): python3 tools/san_moi/demo.py <thư mục ra>
import os,sys,json,base64,re,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/bai/';O=sys.argv[1]+'/';os.makedirs(O,exist_ok=True)
h=open(R+'san-moi/index.html').read().replace('../starters-world/','').replace('<script src="../../pu-kho.js"></script>\n','');h=re.sub(r'\?v=\w+','',h)
h=h.replace('<script src="game.js">','<script>window.SM_NOBACK=1</script><script src="audio-1.js"></script><script src="game.js">').replace('</body>','<script src="audio-2.js" async></script>\n</body>')
open(O+'index.html','w').write(h)
for f in ['game.css','game.js','kids.js','art.js','art2.js','scenes.js','maps.js','data.js']:shutil.copy(R+'san-moi/'+f,O)
os.makedirs(O+'maps',exist_ok=True)
for f in os.listdir(R+'san-moi/maps'):shutil.copy(R+'san-moi/maps/'+f,O+'maps/')
for f in ['avatar.js','sw-bgm.js']:shutil.copy(R+'starters-world/'+f,O)
d=open(R+'san-moi/data.js').read();D=json.loads(d[d.index('window.SM_DATA=')+15:].strip().rstrip(';'))
A={};b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
for c in {q[k] for q in D['q'] for k in ('sq','sk')}:
    u=D['aud']+c[1:]+'.mp3' if c[0]=='a' else 'voice/'+c[1:]+'.mp3';A[u]=b(R+'san-moi/'+u)
G={'voice/'+f:b(R+'san-moi/voice/'+f) for f in os.listdir(R+'san-moi/voice') if 'voice/'+f not in A}
open(O+'audio-1.js','w').write('window.SM_AUD='+json.dumps(G)+';');open(O+'audio-2.js','w').write('Object.assign(window.SM_AUD,'+json.dumps(A)+');')
print(len(G),len(A),{f:os.path.getsize(O+f)//1024 for f in os.listdir(O) if f!='maps'})
