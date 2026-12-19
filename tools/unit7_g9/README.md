# Unit 7 · Natural Wonders of the World · Tiếng Anh 9 (bài mBZx610YdKbJXcb4V0rxbe)
Nguồn: "UNIT 7 - Natural wonders of the world - GV.docx" của cô (đáp án tô vàng = {.mark} khi pandoc → markdown).
Script dùng đường dẫn /tmp/u7w (chép thư mục này về đó, cùng mcq.json/ex.json ở project files unit7-lop9/nguon/):
- `parse.py` đọc gv.md → mcq.json, ex.json · `c_voc.py` 50 từ (4 nhóm, hình fe:=Fluent Emoji 3D, svg:=tự vẽ) + 25 họ từ + phát âm + nghĩa đáp án · `c_expl.py` giải thích key · `c_write.py` bài viết câu (mẫu {a|b}, [x])
- `python3 build.py` → secs.json (xáo seed cố định, PDF & web cùng thứ tự) · `python3 pdf.py && node render.js` → PDF đề + KEY
- `python3 webdata.py bai/<id>/data.js` → data.js + speech.json; giọng CHỈ 2 giọng nữ (cô dặn cho bài này): 'hb'[int(mã,36)%2] qua tools/giong/gen.py
- app.js = khung Đề cương TA7 + tab 📚 Học (vocab thẻ hình, word form, grammar), nhiều đoạn văn chia đôi, bài nghe (audio gốc của cô, nén 64k), nhớ tiến độ theo PU_CLASS + PU_ENDLESSON.
