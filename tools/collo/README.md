# Phố Collocation (`ielts/collo/`)

60 unit theo chủ điểm, mỗi unit là một ô cửa sổ trên phố. Khoá bằng mật khẩu 6 số của góc IELTS.

- `units.js` bản đồ 10 ngôi nhà, 60 unit · `uNN.js` nội dung từng unit (mẫu: `u01.js`, ghi chú trường dữ liệu ở đầu file)
- `app.js` luồng học, 7 chặng, khoá/mở, trả bài · `art.js` hình phố + căn phòng · `stage.js` cảnh 3D (SETS = bối cảnh, POSE = dáng tay) · `key.js` mã mp3 + mẫu câu `{a|b}` `[x]`
- Tiến độ: localStorage `collo-v1`. `?gv=1` = xem thử, mở hết, không lưu.

## Thêm unit
1. Soạn `uNN.js` (ví dụ, hội thoại, bài tập TỰ SOẠN, không chép câu trong sách vì repo công khai). Đáp án đúng luôn để đầu tiên trong `o`, máy tự xáo.
2. Gắn `<script src="uNN.js?v=1">` vào `index.html`, tăng `?v=` của `audio.js`.
3. Hình cụm: Fluent Emoji 3D (MIT) 176px webp trong `img/`.
3b. Soát trước khi thu giọng: `node tools/collo/soat.js 6` (khớp cụm, số cảm xúc, góc máy, dáng, đáp án). Cảnh có sẵn: tea, road, street, ruins, park, home, library, office, bus, airport. Từ Unit 3 lối trả bài để mở khoá là `#/onN`.
4. Thu giọng: `node tools/collo/speech.js > /tmp/collo.json && python3 tools/collo/tts.py /tmp/collo.json` (Hana = Heart, Zoe = Bella; câu hội thoại có chuỗi miệng để nhân vật nhép theo). Lên main thì đẩy mp3 lên kho theo `tools/kho_r2/README.md`.

5. Hội thoại phải có cảm xúc (chị dặn 28/12): mỗi dòng ghi `em:'joy wh'`, mỗi câu nhỏ một cảm xúc theo thứ tự (joy, cheer, wow, ask, wh, worry, sad, warm, calm, tease; bảng ở `emo.py`). Đổi cảm xúc thì chạy tts.py thêm `--thoai`. Cần `pip install praat-parselmouth`.

## Quy tắc chị đặt
Xong unit nào mới mở unit kế (Cửa ải đúng 10/12). Từ Unit 3 trở đi phải trả bài các unit cũ trước (tối đa 12 cụm, ưu tiên cụm hay sai và cụm phải nhớ). Đúng ngay lần đầu 3 lượt trả bài liên tiếp thì thôi hỏi; sai thì đếm lại từ đầu.
