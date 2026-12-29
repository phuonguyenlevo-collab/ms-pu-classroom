# Kho giọng đọc trên Cloudflare R2

Vì sao: GitHub Pages giới hạn 1 GB; 26/12/2026 web 854 MB, trong đó 58.237 mp3 = 770 MB. R2 miễn phí 10 GB, 1 triệu lượt ghi và 10 triệu lượt đọc mỗi tháng.

- `pu-kho.js` (gốc repo): một chỗ duy nhất đổi link mp3 sang kho, biến `KHO` (trống = tắt). pu-kit tự nạp; `bai/bat-coc`, `ielts/index.html`, `ielts/shadow.html` gắn thẻ riêng. Trang mới không dùng pu-kit thì cũng phải gắn.
- `worker.js`: Worker `pu-kho` (binding R2 `BUCKET` → bucket `pu-kho`) phát mp3, chỉ đọc. Dùng địa chỉ workers.dev nên không phải đổi nameserver. Gói miễn phí 100.000 lượt/ngày. Sau này muốn dùng `media.msuyenclassroom.com` thì phải đưa tên miền về Cloudflare, rồi chỉ đổi `KHO`.
- `day_len.py`: đẩy mp3 lên kho, đối chiếu, tải về. `thu.js`: thử với kho giả trên máy.

## Từ 29/12/2026: mp3 giọng đọc CHỈ nằm trên kho
Chị đồng ý xoá mp3 trong repo (trừ `assets/`, `vuon/`). `.gitignore` bỏ qua mp3 nên git không báo khi quên đẩy. Cần `pip install boto3` và `CF_ACCOUNT_ID` (xem CLAUDE.md).

**Bài mới**
1. Sửa bài đã có hoặc dùng chung thư mục mp3 (voice/chung, starters-world, nen-tang, ta6…): tải về trước, `python3 -u tools/kho_r2/day_len.py --lay bai/nen-tang/audio/`. BẮT BUỘC, vì các script thu giọng, demo đọc thư mục mp3 để biết câu nào đã có và để ghi lại `audio.js` / `list.js`; thư mục trống thì danh sách bị ghi mất.
2. Thu và nén giọng như cũ.
3. `python3 -u tools/kho_r2/day_len.py --lam` tới khi "khớp hết", rồi mới push main. Thu lại câu cũ thì thêm `--de <thư mục>`; máy học sinh nhớ mp3 cũ tối đa 7 ngày.

**Lấy lại bản trong repo**: `git checkout 76f80acc9 -- voice bai ielts` (commit main cuối cùng còn mp3).
