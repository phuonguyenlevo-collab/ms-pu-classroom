# Unit 7 · Environmental Protection · Tiếng Anh 8 (bài S8ktWAYL2PBzrZAmRQgcWe)
Soạn lại từ "Unit 7 - GV.docx" của cô (máy cô: D:\Uyên\TRUNG TÂM\2026-2027\G8\Unit 7. ENVIRONMENTAL PROTECTION [File HS, GV).
Chạy trong /home/user/u7 (chép thư mục này về đó):
- Nội dung + key: `c_learn.py` (vocab 6 chủ đề có mã Twemoji, word form, ngữ pháp, phát âm), `c_ex1.py` (phát âm, từ vựng, word form), `c_ex2.py` (câu phức), `c_ex3.py` (nghe, nói, đọc, viết), `opts.txt` (nghĩa + IPA phương án).
- `python3 build.py` → data.js + speech.json (xáo câu seed 20261219, chia đều A/B/C/D). Câu có `fix=True` = đã sửa key/đề gốc (hiện nhãn trong KEY + web).
- `python3 pdf.py && node render.js` → PDF _DE (không đáp án) + _KEY.
- `python3 tts2.py speech.json <bai>/audio` → mp3 chỉ 2 giọng nữ Heart/Bella ('hb'[int(mã,36)%2]) + audio.js (chị chọn riêng cho Unit 7).
- app.js = `python3 mkapp.py app0.js ext.js <bai>/app.js` (khung app.js Đề cương TA7 + phần thêm: học từ vựng có hình/che nghĩa, word form che cột, ngữ pháp, dạng ul/order/pick/ảnh, nghe audio gốc u7-ex1..3.mp3, nhớ tiến độ theo PU_CLASS + vị trí cuộn, PU_ENDLESSON). index.html = `python3 mkindex.py`.
- Sau khi dựng app.js bằng mkapp.py: chạy `python3 tools/g8_u7/fix_multi_blank.py bai/S8ktWAYL2PBzrZAmRQgcWe/app.js` để câu có nhiều chỗ trống @@ hiện đủ ô (đáp án nối bằng ", ").
