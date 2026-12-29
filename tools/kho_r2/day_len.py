"""Đưa mp3 của web lên kho R2 rồi đối chiếu lại từng file. Từ 29/12/2026 mp3 chỉ nằm trên kho (.gitignore bỏ qua mp3), nên bài mới PHẢI đẩy trước khi push main.
   python3 tools/kho_r2/day_len.py           xem sẽ đẩy bao nhiêu file (không đẩy)
   python3 tools/kho_r2/day_len.py --lam     đẩy file mới. File trên kho khác bản trên máy thì chỉ liệt kê
   … --lam --de bai/abc/                     cho ghi đè các file dưới bai/abc/ (khi thu lại giọng)
   … --lay bai/abc/audio/                    tải mp3 từ kho về máy (chạy trước khi dùng script thu giọng, demo… vì các script đó đọc thư mục mp3)
   Cần: pip install boto3 · biến CF_ACCOUNT_ID.
   Khoá: "Network secret" của môi trường cho api.cloudflare.com (proxy tự gắn, không nằm trong máy), hoặc biến CF_API_TOKEN.
   Chạy nhiều tiến trình cho nhanh: --phan 0/4, 1/4… (mỗi tiến trình một phần, nhiều nhất 4), xong chạy lại không có --phan để đối chiếu cả kho.
   Script xin khoá R2 tạm (1 giờ) rồi đẩy bằng khoá đó. KHÔNG xoá gì trong kho hay trong repo."""
import hashlib, json, os, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import boto3
from botocore.config import Config

ACC, BUCKET = os.environ['CF_ACCOUNT_ID'], os.environ.get('CF_BUCKET', 'pu-kho')
TOKEN = os.environ.get('CF_API_TOKEN', 'dummy')
GOC = subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True).strip()

def api(path, body=None):
    r = urllib.request.Request('https://api.cloudflare.com/client/v4' + path, data=json.dumps(body).encode() if body else None,
                               headers={'Authorization': 'Bearer ' + TOKEN, 'Content-Type': 'application/json', 'User-Agent': 'curl/8'})
    return json.load(urllib.request.urlopen(r))['result']

def s3():
    tid = api('/user/tokens/verify')['id']
    k = api(f'/accounts/{ACC}/r2/temp-access-credentials', {'bucket': BUCKET, 'parentAccessKeyId': tid, 'permission': 'object-read-write', 'ttlSeconds': 3600})
    return boto3.client('s3', endpoint_url=f'https://{ACC}.r2.cloudflarestorage.com', region_name='auto', aws_access_key_id=k['accessKeyId'],
                        aws_secret_access_key=k['secretAccessKey'], aws_session_token=k['sessionToken'],
                        config=Config(max_pool_connections=64, retries={'max_attempts': 8, 'mode': 'standard'}))

def trong_kho(c):
    return {o['Key']: o['ETag'].strip('"') for p in c.get_paginator('list_objects_v2').paginate(Bucket=BUCKET) for o in p.get('Contents', [])}

BO = ('assets/', 'vuon/')   # nhạc nền, tiếng khu vườn: giữ trong repo

def tham(t): return sys.argv[sys.argv.index(t) + 1] if t in sys.argv else None

def tren_may():
    r = []
    for d, ds, fs in os.walk(GOC):
        ds[:] = [x for x in ds if x not in ('.git', 'node_modules')]
        r += [os.path.relpath(os.path.join(d, f), GOC) for f in fs if f.endswith('.mp3')]
    return sorted(f for f in r if not f.startswith(BO))

def lay(c, dau):
    can = [f for f in trong_kho(c) if f.startswith(dau) and not os.path.exists(os.path.join(GOC, f))]
    print(f'tải {len(can)} file về {dau}')
    def ve(f):
        p = os.path.join(GOC, f); os.makedirs(os.path.dirname(p), exist_ok=True)
        c.download_file(BUCKET, f, p + '.tai'); os.replace(p + '.tai', p)
    with ThreadPoolExecutor(32) as ex: list(ex.map(ve, can))

def main():
    if '--lay' in sys.argv: return lay(s3(), tham('--lay'))
    ds = tren_may()
    if '--collo' in sys.argv: ds = [f for f in ds if f.startswith('ielts/collo/')]
    if '--phan' in sys.argv:
        i, n = map(int, tham('--phan').split('/')); ds = ds[i::n]
    md5 = {f: hashlib.md5(open(os.path.join(GOC, f), 'rb').read()).hexdigest() for f in ds}
    c = s3(); co = trong_kho(c); de = tham('--de')
    moi = [f for f in ds if f not in co]; khac = [f for f in ds if f in co and co[f] != md5[f]]
    can = moi + [f for f in khac if de and f.startswith(de)]
    print(f'{len(ds)} mp3 trên máy · {len(co)} trong kho · mới {len(moi)} · khác bản trên kho {len(khac)} {khac[:5]} · sẽ đẩy {len(can)}')
    if '--lam' not in sys.argv: return
    def day(f):
        with open(os.path.join(GOC, f), 'rb') as b: c.put_object(Bucket=BUCKET, Key=f, Body=b.read(), ContentType='audio/mpeg')
    with ThreadPoolExecutor(48) as ex:
        for i, _ in enumerate(ex.map(day, can), 1):
            if i % 2000 == 0: print(i, flush=True)
    if can: co = trong_kho(c)
    sai = [f for f in ds if co.get(f) != md5[f]]
    print('Đối chiếu: khớp hết' if not sai else f'CÒN {len(sai)} file chưa khớp (thu lại thì thêm --de): {sai[:5]}')
    sys.exit(bool(sai))

if __name__ == '__main__': main()
