# Kho giọng đọc trên Cloudflare R2

Vì sao: GitHub Pages giới hạn 1 GB; 26/12/2026 web 854 MB, trong đó 58.237 mp3 = 770 MB. R2 miễn phí 10 GB, 1 triệu lượt ghi và 10 triệu lượt đọc mỗi tháng.

- `pu-kho.js` (gốc repo): một chỗ duy nhất đổi link mp3 sang kho, biến `KHO` (trống = tắt). pu-kit tự nạp; `bai/bat-coc`, `ielts/index.html`, `ielts/shadow.html` gắn thẻ riêng. Trang mới không dùng pu-kit thì cũng phải gắn.
- `worker.js`: Worker `pu-kho` (binding R2 `BUCKET` → bucket `pu-kho`) phát mp3, chỉ đọc. Dùng địa chỉ workers.dev nên không phải đổi nameserver. Gói miễn phí 100.000 lượt/ngày. Sau này muốn dùng `media.msuyenclassroom.com` thì phải đưa tên miền về Cloudflare, rồi chỉ đổi `KHO`.
- `day_len.py`: đẩy mp3 mới/đã đổi lên kho và đối chiếu từng file. `thu.js`: thử với kho giả trên máy.

## Thứ tự chuyển
1. Tạo bucket `pu-kho`, Worker, chạy `day_len.py --lam` tới khi "khớp hết".
2. Thử trên một máy bằng localStorage `pu-kho-thu` = địa chỉ kho.
3. Điền `KHO`, lên main. mp3 vẫn còn trong repo để dự phòng.
4. Chạy ổn vài ngày và chị đồng ý mới xoá mp3 trong repo (trừ `assets/`). Chạy lại `day_len.py` ngay trước khi xoá. Bản cũ vẫn lấy lại được từ lịch sử git.

Quay về như cũ: để `KHO=''`; nếu đã xoá mp3 thì khôi phục từ commit trước khi xoá.
Bài mới: thu và nén giọng như cũ, chạy `day_len.py --lam`. Quên đẩy thì web tự lấy mp3 trong repo.
