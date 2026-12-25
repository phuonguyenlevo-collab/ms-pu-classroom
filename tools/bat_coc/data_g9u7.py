# Sinh bai/bat-coc/g9u7.js từ bảng Word forms của bài Unit 7 lớp 9
import json,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/bai/'
s=open(R+'mBZx610YdKbJXcb4V0rxbe/data.js').read();i=s.find('"fam": [[')+7
fam=json.JSONDecoder().raw_decode(s[i:])[0]
j=s.find('"wfm":');wfm=json.JSONDecoder().raw_decode(s[j+6:].lstrip())[0] if j>0 else json.load(open(R+'../tools/unit7_g9/wfm.json'))
d={'id':'g9u7','title':'Tiếng Anh 9 · Unit 7 · Natural Wonders','lesson':'g9-u7-natural-wonders','back':'../mBZx610YdKbJXcb4V0rxbe/','audio':'../mBZx610YdKbJXcb4V0rxbe/audio/','fam':fam,'wfm':wfm}
open(R+'bat-coc/g9u7.js','w').write('/* Bộ từ word form cho game Bắt cóc (sinh bằng tools/bat_coc/data_g9u7.py). Mỗi họ từ: [gốc, động từ, danh từ, người, tính từ, trạng từ] */\nwindow.BC_DATA='+json.dumps(d,ensure_ascii=False,indent=0)+';\n')
print(len(fam),len(wfm))
