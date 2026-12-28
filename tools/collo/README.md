# Phố Collocation (`ielts/collo/`)

60 unit theo chủ điểm, mỗi unit là một ô cửa sổ trên phố. Khoá bằng mật khẩu 6 số của góc IELTS.

- `units.js` bản đồ 10 ngôi nhà, 60 unit · `uNN.js` nội dung từng unit (mẫu: `u01.js`, ghi chú trường dữ liệu ở đầu file)
- `app.js` luồng học, 7 chặng, khoá/mở, trả bài · `art.js` hình phố + căn phòng · `stage.js` cảnh 3D (SETS = bối cảnh, POSE = dáng tay) · `key.js` mã mp3 + mẫu câu `{a|b}` `[x]`
- Tiến độ: localStorage `collo-v1`. `?gv=1` = xem thử, mở hết, không lưu.

## Sửa hoặc thêm unit
Đủ 60 unit từ 28/12. Unit 1–5 viết thẳng trong `uNN.js`. **Unit 6–60 viết ở `tools/collo/src/uNN.txt`**, máy sinh ra `ielts/collo/uNN.js` (đừng sửa tay file sinh ra).

1. Soạn hoặc sửa `src/uNN.txt`. Ví dụ, hội thoại, bài tập TỰ SOẠN, không chép câu trong sách vì repo công khai. Mỗi dòng 1 mục, cột cách nhau bằng `~`, ghi chú dạng dòng (U S K C E T G D H Z M F Y V) ở đầu `dung.js`. Đủ 16 cụm `C`, 4 cụm một nhóm `S`, cụm nào cũng phải xuất hiện trong hội thoại.
2. `node tools/collo/dung.js 6` dựng file web, `python3 tools/collo/hinh.py` lấy hình Fluent Emoji 3D còn thiếu, `node tools/collo/soat.js 6` soát (phải ra "ổn").
3. Thu giọng: `node tools/collo/speech.js > /tmp/collo.json && python3 tools/collo/tts.py /tmp/collo.json` (chỉ thu câu còn thiếu, khoảng 3–4 phút một unit; Hana = Heart, Zoe = Bella). Cần `pip install praat-parselmouth`.
4. Tăng `?v=` của `audio.js` và của `uNN.js` trong `index.html`.
5. **Mp3 từ Unit 6 trở đi KHÔNG nằm trong git**, chỉ ở kho R2: `python3 tools/kho_r2/day_len.py --collo --lam`, thấy "khớp hết" rồi mới push main. Mất kho thì phải thu lại bằng bước 3.

Cảnh 3D có sẵn: tea, road, street, ruins, park, home, library, office, bus, airport, kitchen, shop, school, clinic, cinema, beach.

Hội thoại phải có cảm xúc (chị dặn 28/12): mỗi dòng ghi cảm xúc, mỗi câu nhỏ một cảm xúc theo thứ tự (joy, cheer, wow, ask, wh, worry, sad, warm, calm, tease; bảng ở `emo.py`). Đổi cảm xúc thì chạy tts.py thêm `--thoai`.

Nút "Giáo viên mở hết" (mật khẩu GV) mở cả phố trên máy đó, lưu ở localStorage `collo-gv`.

## Quy tắc chị đặt
Xong unit nào mới mở unit kế (Cửa ải đúng 10/12). Từ Unit 3 trở đi phải trả bài các unit cũ trước (tối đa 12 cụm, ưu tiên cụm hay sai và cụm phải nhớ). Đúng ngay lần đầu 3 lượt trả bài liên tiếp thì thôi hỏi; sai thì đếm lại từ đầu.
