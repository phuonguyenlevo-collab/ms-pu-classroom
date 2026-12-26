#!/bin/bash
# /tmp/speech.json → bai/nen-tang/audio/*.mp3 + audio.js
cd "$(dirname "$0")/../.."
python3 - <<'P'
import json,os,re
# chỉ 2 giọng nữ Heart / Bella (chị dặn 25/12)
V=lambda h:(lambda n:'hb'[n%3] if n%3<2 else 'hb'[n//3%2])(int(h,36))
# read quá khứ đọc là /red/: chữ hiện trên web giữ nguyên, chỉ đổi chữ đưa cho máy đọc
R={'read, read':'read, red','He read this book last month.':'He red this book last month.'}
# → · … trong bảng đại từ (I → my) đọc thành khoảng nghỉ
# giờ viết 8.15 đọc “eight fifteen”, 5.00 đọc “five o'clock” (không phải số đo 1.50 m)
H=lambda t:re.sub(r'\b(\d{1,2})\.([0-5]\d)\b(?! ?m\b)',lambda m:m[1]+(" o'clock" if m[2]=='00' else ' '+m[2]),t)
# năm 2050 đọc “twenty fifty”; bỏ hình emoji
Y=lambda t:re.sub(r'\b20([2-9]\d)\b',r'20 \1',re.sub('[\u2600-\u27bf\ufe0f\U0001f000-\U0001faff]\\s*','',t))
D=lambda t:R.get(t,re.sub(r'\s*[→·…]\s*',', ',Y(H(t)).replace('He read a book under','He red a book under')))
o='bai/nen-tang/audio';L=json.load(open('/tmp/speech.json'))
json.dump([[f'{o}/{h}.mp3',D(t),V(h)] for h,t in L if not os.path.exists(f'{o}/{h}.mp3')],open('/tmp/gn-jobs.json','w'))
P
for i in 0 1; do OMP_NUM_THREADS=2 python3 tools/giong/gen.py /tmp/gn-jobs.json $i 2 & done; wait
for f in bai/nen-tang/audio/*.new; do [ -e "$f" ] && mv "$f" "${f%.new}"; done
python3 - <<'P'
import os,json
a=sorted(f[:-4] for f in os.listdir('bai/nen-tang/audio') if f.endswith('.mp3'));open('bai/nen-tang/audio.js','w').write('window.GN_AUDIO='+json.dumps(a,separators=(',',':'))+';\n');print(len(a),'mp3')
P
