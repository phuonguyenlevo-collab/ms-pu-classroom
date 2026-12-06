# Ms.Uyên (Pu) Classroom

Web ôn tập cho học sinh của cô Phương Uyên (Ms.Pu / Ms.Uyên), giáo viên Tiếng Anh, Maths & Science (dạy bằng tiếng Anh), khối 6–10.
Chạy trên GitHub Pages: https://phuonguyenlevo-collab.github.io/ms-pu-classroom/
Cô không biết code: trả lời bằng tiếng Việt, xưng "em", gọi "chị"; giải thích từng bước bấm ở đâu; ưu tiên sản phẩm đẹp, trực quan.

## Cấu trúc
- `index.html` — trang chủ. Phong cách Gen-Z retro (khung viền đen dày, nền xanh chanh kẻ ô, chữ Be Vietnam Pro nghiêng đậm) + Noel: tuyết rơi cả trang né theo chuột (Nhiều/Ít/Tắt), nhạc nền Silent Night kiểu hộp nhạc (mặc định tắt), thanh chọn khối dính trên đầu, lọc môn, tìm bài (phím /). Nút **Giáo viên** (mật khẩu) → "Sửa tên & phân loại" và "Kết quả học sinh".
- `lessons.js` — danh sách bài mặc định `window.PU_LESSONS` (id, g=khối, mon, loai, ten, mota, an=ẩn, tt=thứ tự, path). Khi đã nối Sheet, bản trong tab "Danh sách bài" của Google Sheet được ưu tiên.
- `config.js` — `scriptUrl` (link Web App Google Apps Script), `defaultName:'Cục Dàng'`.
- `pu-kit.js` — bộ công cụ chung gắn vào MỌI bài: hỏi tên học sinh trước khi vào (bỏ trống → "Cục Dàng"; hoặc "Giáo viên: cả lớp cùng làm" với danh sách lớp thêm/bớt được, lưu theo khối), ghi "Vào bài"/"Nộp bài" về Sheet, thanh công cụ góc dưới trái: Đồng hồ đếm ngược (chỉ chạy khi cô bấm), Gọi tên ngẫu nhiên chia đều (chế độ cả lớp), Bảng ghi chú giảng bài (vẽ đè/nền trắng + ô gõ chữ, lưu theo bài), Nộp bài, Trang chủ. Âm thanh Noel dùng chung `PU.sfx('ok'|'no'|'pick'|'end'|'tap')`.
  Gắn: `<script src="../pu-kit.js" data-id="MÃ_BÀI"></script>` trước `</body>` (bài trong thư mục con dùng `../../pu-kit.js`).
  Bài tự chấm điểm: đặt `window.PU_GETSCORE=()=>({dung,tong,chua,lop})`; nạp script của bài sau cổng hỏi tên bằng `data-load="data.js,app.js"`; đọc `window.PU_STUDENT`, `window.PU_MODE` ('solo'|'group'), `window.PU_ROSTER`.
- `bai/` — 60 bài (chép từ artifact Claude). Bài một file: `bai/<id>.html`. 13 bài nhiều file: `bai/<id>/index.html` + ảnh/âm thanh/data.
- `google-sheet/Code.gs` — Apps Script nhận dữ liệu (tab "Kết quả", "Danh sách bài"); mật khẩu giáo viên `MAT_KHAU` (mặc định 2026). Sửa file này thì cô phải dán lại vào Apps Script và **Triển khai → Quản lý triển khai → Chỉnh sửa → Phiên bản mới**.

## Trạng thái (06/12/2026)
- Đã nối Google Sheet, Web App chạy được.
- **Bài thử đã tích hợp đầy đủ**: `bai/C8x4mbBggZeGzxF5L8aWGb/` (Lớp 9 · Test 01 Cuối kì 1) — bỏ tên cài sẵn, dùng tên HS nhập, báo điểm khi Nộp bài. Cách làm nằm trong `/home/claude/patch_test.py` của phiên trước (đã chép vào `tools/patch_test.py`).
- 59 bài còn lại: đã có pu-kit (hỏi tên, ghi lượt vào, đồng hồ, gọi tên, bảng, nộp bài) nhưng vẫn giữ theme và danh sách tên cài sẵn riêng của từng bài.

## Việc tiếp theo cô muốn
1. Áp cách tích hợp của bài thử cho 7 bài Test cùng mẫu data.js+app.js: E1KQeRrvrxJH5SkMxZssEu, 1sfh6472oBu6K66apymDFV (7 Anh 2), HeUEFHq63s18Hrg3xse8zw, 2qWzue5oNnJ11VqYh6Gf9b (8 Anh 2), 8eS4txBf5ut2Vdp58oesi9, 3HfNPT6k54byxh2ZME7xxn (Lớp 9), X6rcWuahJAKjjB61EhmHVq (GS9).
2. Đồng bộ theme Noel + âm thanh đúng/sai Noel cho mọi bài; gọi HS bằng tên đã nhập hoặc "Cục Dàng"; bỏ danh sách tên HS cài sẵn trong từng bài.
3. Mỗi bài: random tên linh hoạt (lớp đông/lớp 1 em), đồng hồ khi cô chủ động đặt, bảng ghi chú giảng bài.
4. Thiếu file: `bai/UCpeHpGpyc49Q5QoSNo7Xv/audio/u6-quiz.mp3` (4,5 MB, cần cô gửi); Science 9 Review (`6A95jGUL8qj5Zm2Ab4Bi11`) thiếu ~300 file audio/q, audio/w → đang dùng giọng máy đọc thay thế.

## Chuẩn artifact/bài của cô (giữ khi làm bài mới)
Luôn kèm key đáp án chi tiết; vocab có audio; đáp án ABCD ẩn đến khi GV bấm hiện, xếp 2 trên 2 dưới; reading chia 2 cột song song; âm thanh đúng/sai sôi nổi; ô cộng điểm cho HS và sửa danh sách lớp; random gọi tên chia đều; cỡ chữ chỉnh tới 210%.

## Lưu ý kỹ thuật
- GitHub chỉ cho tải lên web tối đa 100 file/lần — nay sửa trực tiếp trong repo rồi push là xong.
- Không dùng tính năng riêng của Claude artifact (window.claude db/storage) vì web chạy ngoài Claude.
- POST lên Apps Script dùng `Content-Type: text/plain` để tránh CORS preflight.
