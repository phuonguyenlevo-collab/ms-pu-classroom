# Tiếng Anh 6 tập 2 (Global Success), mỗi unit 1 bài web
Khung chung: `bai/ta6/app.js` + `bai/ta6/style.css`. Mỗi unit: `bai/ta6/uNN/` (index.html, data.js, audio.js, audio/, img/). Mã bài `ta6-uNN`.

1. Soạn `uNN.py` (mẫu `u07.py`): SETS từ vựng, WF họ từ, GRAM, SECS bài tập (`src=('SGK'|'SBT', trang, bài)`), LISTEN, DAYS (lộ trình theo buổi). Nghĩa phương án: `opts_uNN.txt`.
2. `python3 build.py uNN` sinh data.js và danh sách câu thu giọng.
3. `python3 art.py ~/ic uNN` lấy hình (cần `@iconify-json/fluent-emoji` trong ~/ic). Thêm `star.svg` (màn hoàn thành).
4. `python3 tts.py uNN` thu giọng Kokoro Heart/Bella (chạy lại chỉ thu câu còn thiếu).
5. `python3 demo.py uNN thu_muc_ra` dựng bản xem thử một trang.
