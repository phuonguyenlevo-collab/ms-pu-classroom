# Giọng bọn bắt cóc (Bella) → bai/bat-coc/voice/<mã>.mp3. Hiệu ứng trầm/vang làm lúc chạy (game.js). Chạy: python3 tools/bat_coc/tts.py
import json,os,sys,subprocess
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L={
'catch1':"Ha ha ha! I've got you!",'catch2':"You can't run from me!",'catch3':"Gotcha! Welcome to my dark, dark home.",'catch4':"Mmm... a new prisoner! How lovely!",
'word1':"Your word is...",'word2':"Listen carefully. The word is...",'word3':"Here is your word...",
'v1':"Give me the verb!",'v2':"What is the verb?",'n1':"Give me the noun!",'n2':"What is the noun?",
'p1':"Give me the noun for a person!",'p2':"What do we call the person?",'a1':"Give me the adjective!",'a2':"What is the adjective?",
'r1':"Give me the adverb!",'r2':"What is the adverb?",'o1':"Give me the opposite!",'o2':"What is the opposite?",
's1':"Complete the sentence!",'s2':"Listen! What is the missing word?",
'f1':"Give me the whole word family!",'f2':"Tell me all the words in this family!",
'ok4':"Argh! Correct! Take the coins and go!",'ok2':"No! How did you know that? Go away!",'ok3':"Oh no! You are too clever! You may go.",
'no4':"Wrong answer! Pay me!",'no2':"Wrong answer! Your coins are mine!",'no3':"Ha ha ha! Give me your coins!",
'broke1':"Wrong again! And no coins left? Poor thing!",'val10':"The next question is worth ten coins!",
'val20':"The next question is worth twenty coins!",
'val30':"The next question is worth thirty coins!",
'val40':"The next question is worth forty coins!",
'val50':"The next question is worth fifty coins!",
'val60':"The next question is worth sixty coins!",
'time1':"Time is up! Answer me!",
'end1':"The night is over. Let's count the coins!",'win1':"Ha ha ha! All the coins are mine!"}
out=R+'/bai/bat-coc/voice/';os.makedirs(out,exist_ok=True)
json.dump([[out+k+'.mp3',t,'b'] for k,t in L.items() if not os.path.exists(out+k+'.mp3')],open('/tmp/bc.json','w'))
subprocess.run([sys.executable,R+'/tools/giong/gen.py','/tmp/bc.json'],check=True)
for f in os.listdir(out):
    if f.endswith('.new'):os.replace(out+f,out+f[:-4])
