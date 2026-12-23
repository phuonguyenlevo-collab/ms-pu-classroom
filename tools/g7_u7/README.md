# Unit 7 · Traffic · Tiếng Anh 7 (bài LgEEyZzF4jUeQjjvQD4Gp6)
Soạn lại từ 2 file GV của cô (BTRL + TEST Unit 7 Traffic, máy cô: thư mục g7\Unit 7 – Traffic) + 3 mp3 nghe.
- Nội dung + key: `c_learn.py` (vocab, 24 họ từ kèm 2 câu vận dụng, ngữ pháp, phát âm), `c_ex1.py` (phát âm, từ vựng, word form), `c_ex2.py` (ngữ pháp, nói, viết), `c_ex3.py` (đọc, nghe, sắp xếp), `c_test.py` (Unit Test 64 câu), `opts.txt` (IPA + nghĩa phương án). `fix`/`note` = câu đã chỉnh so với file gốc (chỉ hiện trong PDF KEY).
- `python3 art.py <thư mục có node_modules/@iconify-json/fluent-emoji> <bai>/img` → hình từ vựng (Fluent Emoji + SVG tự vẽ `x-…`).
- `python3 build.py` → data.js + $U7WORK/speech.json (seed cố định, A/B/C/D chia đều, `derange()` bảo đảm khung từ KHÔNG trùng thứ tự câu).
- `python3 pdf.py && node render.js` → PDF _DE + _KEY (cùng dữ liệu với web) trong $U7WORK (mặc định /home/user/u7t).
- `python3 tts2.py $U7WORK/speech.json <bai>/audio` → chỉ 2 giọng nữ Heart/Bella + audio.js. File nghe gốc: u7-ex1, u7-ex2 (đã cắt đoạn lạc giây 26–41), u7-quiz.
- `python3 demo.py out.html` → bản xem thử 1 file. app.js/index.html dựa trên bài Unit 7 lớp 8.
