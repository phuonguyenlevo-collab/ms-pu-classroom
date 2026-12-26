# Giọng game Săn mồi: lời dẫn (Bella) + câu hỏi (Heart/Bella) → bai/san-moi/voice/. Chạy sau node tools/san_moi/data.js
import json,os,sys,subprocess
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L={'start1':"Welcome... to the midnight hunt.",'pick1':"Who will be the hunter tonight?",'bait1':"Choose your bait... if you dare.",'ammo1':"Choose your pumpkin... if you dare.",
'val1':"How many rubies will you bet?",'val2':"Name your price, hunter.",'list2':"Which question will you use tonight, hunter?",'ate1':"It ate your bait! Pay up, hunter!",'deep1':"Something is moving... down in the deep.",'deep2':"The sea is hungry tonight.",'tree1':"Something is watching you... from the trees.",'tree2':"Don't look up. They are looking at you.",
'grave1':"Something is digging... right under your feet.",'grave2':"The mummies are waking up.",'castle1':"The vampires are awake. Hide your neck!",'castle2':"Something is flying around the tower.",
'farm0':"Choose your dinner... and throw it!",'farm1':"Cluck, cluck, cluck! Which chicken is it?",'farm2':"Run, chickens, run!",'space0':"Choose a snack for the aliens.",'space1':"In space, nobody can hear you chew.",'space2':"Hello, little aliens! Dinner time!",
'gh1':"Ooooh! A new ghost is rising!",'gh2':"Ha ha ha! Delicious! But look... here comes the ghost!",'gh3':"The ghost wants revenge!",'alive1':"It's alive! It's alive!",
'got1':"Ha ha ha! Look what we have here!",'got2':"There is no escape now. Answer me!",'got3':"Got you! Answer, or you are dinner!",
'ok1':"Correct! It slips away into the dark.",'ok2':"No! It got away!",'ok3':"Argh! Too clever for the hunter!",
'no1':"Wrong! Dinner is served!",'no2':"Wrong answer! Light the fire!",'no3':"Ha ha ha! Delicious!",
'out1':"No rubies left. Another ghost for my collection!",'next1':"Now the hunted becomes the hunter.",'next2':"Your turn to hunt. Enjoy it, while it lasts.",'time1':"Time is up! Answer me!",
'end1':"The night is over. Let us count the rubies.",'win1':"Only one is left in the game. What a night!"}
out=R+'/bai/san-moi/voice/';os.makedirs(out,exist_ok=True)
J=[[out+k+'.mp3',t,'b'] for k,t in L.items()]+[[out+h+'.mp3',t,'hb'[int(h,36)%2]] for h,t in json.load(open('/tmp/sm-jobs.json'))]
J=[j for j in J if not os.path.exists(j[0])];json.dump(J,open('/tmp/sm.json','w'));n=3
ps=[subprocess.Popen([sys.executable,R+'/tools/giong/gen.py','/tmp/sm.json',str(i),str(n)]) for i in range(n)]
for p in ps:p.wait()
for f in os.listdir(out):
    if f.endswith('.new'): # câu của Heart/Bella: 32 kbps là đủ (tools/nen_audio/README.md)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',out+f,'-b:a','32k','-compression_level','0','-f','mp3',out+f[:-4]],check=True);os.remove(out+f)
print(len(os.listdir(out)),'file')
