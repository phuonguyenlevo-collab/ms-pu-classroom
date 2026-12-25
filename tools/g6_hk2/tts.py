# Thu giọng Heart/Bella cho 1 unit: python3 tts.py u07 (cần ~/kk/kokoro…, xem tools/giong/README.md)
import json, os, sys, subprocess
H = os.path.dirname(os.path.abspath(__file__)); UID = sys.argv[1]; B = os.path.abspath(f'{H}/../../bai/ta6/{UID}'); A = B + '/audio'; os.makedirs(A, exist_ok=True)
S = json.load(open(f'/tmp/ta6-{UID}-speech.json')); L = json.load(open(f'/tmp/ta6-{UID}-listen.json')); T = f'/tmp/ta6-{UID}-t'; os.makedirs(T, exist_ok=True)
need = {h for h, _ in S}
for f in os.listdir(A):
    if f.endswith('.mp3') and not f.startswith('x-') and f[:-4] not in need: os.remove(f'{A}/{f}')
J = [[f'{A}/{h}.mp3', t, 'hb'[int(h, 36) % 2]] for h, t in S if not os.path.exists(f'{A}/{h}.mp3')] + [[f'{T}/{k}-{i:02d}.mp3', t, v] for k, x in L.items() for i, (v, t) in enumerate(x)]
json.dump(J, open('/tmp/ta6-jobs.json', 'w'))
ps = [subprocess.Popen([sys.executable, f'{H}/../giong/gen.py', '/tmp/ta6-jobs.json', str(i), '3']) for i in range(3)]; [p.wait() for p in ps]
for d in (A, T):
    for f in os.listdir(d):
        if f.endswith('.new'): os.replace(f'{d}/{f}', f'{d}/{f[:-4]}')
subprocess.run(f'ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=24000:cl=mono -t 0.55 -b:a 48k {T}/sil.mp3', shell=True, check=True)
for k, x in L.items():
    open(f'{T}/{k}.txt', 'w').write(''.join(f"file '{k}-{i:02d}.mp3'\nfile 'sil.mp3'\n" for i in range(len(x))))
    subprocess.run(f'ffmpeg -y -loglevel error -f concat -safe 0 -i {T}/{k}.txt -ar 24000 -ac 1 -b:a 48k {A}/x-{k}.mp3', shell=True, check=True)
have = sorted(f[:-4] for f in os.listdir(A) if f.endswith('.mp3') and not f.startswith('x-'))
open(B + '/audio.js', 'w').write('window.T_AUDIO=' + json.dumps(have) + ';\n'); print('xong', len(have), 'thiếu', len(need - set(have)))
