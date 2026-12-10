import json,os
sp=json.load(open('speech.json'))
for d,items in sp.items():
    R=f'/home/user/ms-pu-classroom/bai/{d}/';used={h for h,t in items}
    for f in os.listdir(R+'audio'):
        if f[:-4] not in used: os.remove(R+'audio/'+f)
    have={f[:-4] for f in os.listdir(R+'audio')}
    print(d,len(used),len(have),used<=have)
    open(R+'audio.js','w').write('window.T_AUDIO='+json.dumps(sorted(used))+';')
