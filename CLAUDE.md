# Ms.Uyên (Pu) Classroom

Web ôn tập cho học sinh của cô Phương Uyên (Ms.Pu / Ms.Uyên), giáo viên Tiếng Anh, Maths & Science (dạy bằng tiếng Anh), khối Starters, 6–10.
Chạy trên GitHub Pages: https://phuonguyenlevo-collab.github.io/ms-pu-classroom/
Cô không biết code: trả lời bằng tiếng Việt, xưng "em", gọi "chị"; giải thích từng bước bấm ở đâu; ưu tiên sản phẩm đẹp, trực quan.

## Cấu trúc
- `index.html` — trang chủ. Phong cách Gen-Z retro (khung viền đen dày, nền xanh chanh kẻ ô, chữ Be Vietnam Pro nghiêng đậm) + Noel: tuyết rơi cả trang né theo chuột (Nhiều/Ít/Tắt), nhạc nền Silent Night kiểu hộp nhạc (mặc định tắt), thanh chọn khối dính trên đầu, lọc môn, tìm bài (phím /). Nút **Giáo viên** (mật khẩu) → "Sửa tên & phân loại" và "Kết quả học sinh".
- `lessons.js` — danh sách bài mặc định `window.PU_LESSONS` (id, g=khối, mon, loai, ten, mota, an=ẩn, tt=thứ tự, path). Khi đã nối Sheet, bản trong tab "Danh sách bài" của Google Sheet được ưu tiên.
- `config.js` — `scriptUrl` (link Web App Google Apps Script), `defaultName:'Cục Dàng'`.
- `pu-kit.js` — bộ công cụ chung gắn vào MỌI bài: hỏi tên học sinh trước khi vào (bỏ trống → "Cục Dàng"; hoặc "Giáo viên: cả lớp cùng làm" với danh sách lớp thêm/bớt được, lưu theo khối), ghi "Vào bài"/"Nộp bài" về Sheet, thanh công cụ góc dưới trái: Đồng hồ đếm ngược (chỉ chạy khi cô bấm), Gọi tên ngẫu nhiên chia đều (chế độ cả lớp), Bảng ghi chú giảng bài (vẽ đè/nền trắng + ô gõ chữ, lưu theo bài), Nộp bài, Trang chủ. Âm thanh Noel dùng chung `PU.sfx('ok'|'no'|'pick'|'end'|'tap')`.
  Gắn: `<script src="../pu-kit.js" data-id="MÃ_BÀI"></script>` trước `</body>` (bài trong thư mục con dùng `../../pu-kit.js`).
  Bài tự chấm điểm: đặt `window.PU_GETSCORE=()=>({dung,tong,chua,lop})`; nạp script của bài sau cổng hỏi tên bằng `data-load="data.js,app.js"`; đọc `window.PU_STUDENT`, `window.PU_MODE` ('solo'|'group'), `window.PU_ROSTER`.
- `bai/` — 61 bài (chép từ artifact Claude). Bài một file: `bai/<id>.html`. 13 bài nhiều file: `bai/<id>/index.html` + ảnh/âm thanh/data.
- `google-sheet/Code.gs` — Apps Script nhận dữ liệu (tab "Kết quả", "Danh sách bài"); mật khẩu giáo viên `MAT_KHAU` (mặc định 2026). Sửa file này thì cô phải dán lại vào Apps Script và **Triển khai → Quản lý triển khai → Chỉnh sửa → Phiên bản mới**.

## Trạng thái (08/12/2026)
- Đã nối Google Sheet, Web App chạy được.
- Cổng vào bài (pu-kit) có 2 lựa chọn: **Lớp đông** (cô nhập danh sách HS hôm nay — một danh sách chung `pu-roster`, không chia lớp nữa) hoặc **Lớp 1 học sinh** (nhập tên em đó). Lựa chọn được nhớ trong phiên (sessionStorage `pu-session`), sang bài khác có nút "Tiếp tục như bài trước".
- Lớp đông: nút **Thi đua · Random** — random chia đều, bấm tên để cô tự gọi, nút −/+ điểm, vắng/có mặt, thêm/sửa danh sách; Nộp bài gửi điểm từng em ("Điểm thi đua") về Sheet.
- **8 bài Test đã tích hợp đầy đủ** (bỏ danh sách/tên cài sẵn, dùng lựa chọn ở cổng, báo điểm): C8x4mbBggZeGzxF5L8aWGb, X6rcWuahJAKjjB61EhmHVq (GS9, mẫu CLASSES big/qa), E1KQeRrvrxJH5SkMxZssEu + 1sfh6472oBu6K66apymDFV (7 Anh 2, mẫu KEY cố định), HeUEFHq63s18Hrg3xse8zw, 2qWzue5oNnJ11VqYh6Gf9b, 8eS4txBf5ut2Vdp58oesi9, 3HfNPT6k54byxh2ZME7xxn. Lưu ý: app.js các bài này bọc trong `{ ... }` — code nối phải đặt TRƯỚC dấu `}` cuối. Các bài này dùng `data-tools="board"` (đã có random/điểm riêng).
- **15 bài ôn thi lớp 7–8–9 đã nối bằng "cầu nối"** (pu-kit phát sự kiện `pu:ready` {mode,name,roster}; bài nghe sự kiện để thay danh sách lớp/tên, ẩn ô chọn lớp riêng, chuông đúng/sai gọi `PU.sfx('ok'|'no')`): 6pMQ…, 7Qbx…, BgWT…, 7bNK… (mẫu ROS/ACT lớp 8), NP1d… (KT HK1 TA9), 1uSv… (G8 Review, hình hero đã đổi cảnh Noel), QF3q… (G7 Review), FTdw…, C1BB…, U3bb…, UCpe…, PZdF… (mẫu roster/SOLO/setMode), 4oUF… (Unit 6 A Visit, nạp qua data-load), WAaZ… (GS8 sửa bài), QaBR… (Team Battle). Công cụ: `tools/bridge.py` (add_bridge tự chèn vào TRONG script bọc `{…}`), `tools/fam_*.py`.
- **Đã bỏ hết tên HS / tên lớp cài sẵn** (07/12): tiêu đề bài & lessons.js không còn tên riêng; nhãn "7 Anh 2/8 Anh 2/9 Anh 5/8A2" → "Lớp 7/8/9". `tools/fam_names.py` nối thêm 11 bài có ô chọn tên riêng (QYVv, VGAZ, Bqtj, BfCg, VL7g, M82g, BbQj, DTZM, Nt5u, MUyc, NRKF); danh sách lớp cài sẵn → lấy `pu-roster`. pu-kit `nameSwap()` tự thay tên cũ còn sót trong chữ hiển thị (1 HS → tên em đó, lớp đông → "các em"); bài nào không muốn thay đặt `<html data-noswap>`. J2fA 2 đề đổi tên "Đề A/Đề B". Bài trùng 6p5y (Lesson 4 Vocabulary bản 2) đã ẩn.

- 07/12: thêm bài 1YkcWx9ZvPUnadhXHh8RyV "Ôn tập Test 1-2-3 HK1" (G9, mẫu Test, nối bằng tools/patch_test.py).
- 08/12: bài K1bs1bL5dmdGB8aeLbFejv "G8 Science End-Term 1 Review" (G8, Science, Ôn tập, tt 46.5) — bài nhiều file `bai/K1bs…/` (index.html + data.js + app.js + audio.js + audio/*.mp3). Làm theo mẫu Science 9 Review: 8 bài theo study pack (mỗi bài: vocab có audio + Radio, key notes có hình SVG, practice nhiều bài label kiểu bấm ô số rồi bấm từ), cộng Practice Test ETT1 13 câu + key chi tiết. **Giọng đọc tự nhiên**: 253 file mp3 thu bằng Kokoro TTS (giọng bf_emma, en-GB, tải model từ GitHub release thewh1teagle/kokoro-onnx; Bing/edge-tts và HuggingFace bị chặn), tên file = djb2 base36 của câu đã clean; thiếu file thì dùng giọng máy. Bảng lớp/random/điểm riêng (data-tools="board"), cầu nối pu:ready, PU_GETSCORE.
- 08/12: **mở mục Starters** trên trang chủ: khối `g:0` (G có `n:'Starters'`, hàm `GL()` hiện tên tab/tiêu đề; pu-kit gửi khoi 0). Bài đầu tiên ErS1ZU2zAxdemEtmuzp4DU "Tổng ôn Starters Part 1" (thư mục `bai/ErS1ZU2zAxdemEtmuzp4DU/` gồm index.html + data.js + img/ Twemoji SVG): Get Ready for Starters tr.25–74 (Unit 4–10, Revision 1–2), 14 phần · 289 câu: vocab 126 từ có hình + Radio, Look & write, Tick ✓✗, Matching (bấm nối), Điền khuyết, To be, Present simple, There is/are, some/any · much/many, Doing/can/where, Grammar mix, Listening (giọng Web Speech tự nhiên, ưu tiên Microsoft Natural trên Edge), Reading & Writing chia đôi, Nghe & viết, tab Sửa lỗi ×12 (từ sai tự gom, chép 12 lần). data-tools="board", cầu nối pu:ready, PU_GETSCORE.
- 07/12: thêm bài 97NaQ2gRHXd6vJH1cdRC9V "Test 04 Cuối kì 1" (G9, Kiểm tra, tt 50.2; mẫu Test: âm thanh Noel đa dạng + bảng ghi chú riêng, không tên cài sẵn, nối bằng tools/patch_test.py).
- Trang chủ có lọc **📝 Ôn tập & kiểm tra / 📖 Dạy học** (trường `kieu`; nếu trống thì suy từ Loại theo DEF_KIEU) + lọc môn (tự thêm môn mới); khi "Tất cả" thì chia 2 mục. Trang "Sửa tên & phân loại": kéo ⠿ / ▲▼ để sắp xếp (tự đánh lại tt), cột Ôn tập/Dạy học, Môn/Loại có "＋ Thêm mới…". Code.gs thêm cột 10 "Ôn tập/Dạy học" (trả v:2) — cô cần dán lại Code.gs + Phiên bản mới thì cột này mới lưu lên Sheet.

- 09/12: nhạc nền chuyển sang `pu-music.js` (dùng chung trang chủ + mọi bài; pu-kit tự nạp). Bấm nút Nhạc → khung chỉnh: bật/tắt, nguồn 🎼 hộp nhạc Silent Night hoặc ▶️ YouTube (dán link video/playlist; player YouTube ẩn, lặp lại, nhớ chỗ đang phát để sang bài khác phát tiếp), thanh âm lượng 0–100%. Lưu trên máy: localStorage `pu-music`, `pu-music-src`, `pu-music-yt`, `pu-music-vol`, `pu-music-pos`. Có thể đặt link mặc định cho mọi máy bằng `musicYT` trong config.js. `window.PUM` (set/toggle/setVolume/setSource/panelHTML/bindPanel). nameSwap thêm tên ngắn Quân/Tường/Hương/Hân (so khớp nguyên từ).

## Việc tiếp theo cô muốn
1. ĐÃ XONG: mọi bài dùng chung cổng vào bài của pu-kit.
2. Theme Noel: ĐÃ đổi bảng màu 47 bài sang đỏ Noel/xanh thông/vàng kim/nền kem bằng `tools/noel_theme.py` (bài đã đổi có `<html data-noel="1">`; bài màu-có-nghĩa như thang pH chỉ đổi :root; phiếu in đen trắng LHvF/MUyc/NRKF giữ nguyên). pu-kit thêm dây đèn nhấp nháy trên đầu + tuyết nhẹ (tắt ở nút tên góc dưới trái). Âm thanh đúng/sai đã đồng bộ ở 23 bài (8 Test + 15 bài ôn thi); các bài còn lại vẫn âm thanh riêng.
3. Thiếu file: `bai/UCpeHpGpyc49Q5QoSNo7Xv/audio/u6-quiz.mp3` (4,5 MB, cần cô gửi); Science 9 Review (`6A95jGUL8qj5Zm2Ab4Bi11`) thiếu ~300 file audio/q, audio/w → đang dùng giọng máy đọc thay thế.

## Chuẩn artifact/bài của cô (giữ khi làm bài mới)
Luôn kèm key đáp án chi tiết; vocab có audio; đáp án ABCD ẩn đến khi GV bấm hiện, xếp 2 trên 2 dưới; reading chia 2 cột song song; âm thanh đúng/sai sôi nổi; ô cộng điểm cho HS và sửa danh sách lớp; random gọi tên chia đều; cỡ chữ chỉnh tới 210%.

## Lưu ý kỹ thuật
- GitHub chỉ cho tải lên web tối đa 100 file/lần — nay sửa trực tiếp trong repo rồi push là xong.
- Không dùng tính năng riêng của Claude artifact (window.claude db/storage) vì web chạy ngoài Claude.
- POST lên Apps Script dùng `Content-Type: text/plain` để tránh CORS preflight.

- 08/12: thêm bài 10b88f04-1872-445f-a18a-06a1902e2d0e "Ôn tập HK1 test 1+2" (G6, English, Ôn tập, tt 9) — bài nhiều file `bai/10b88…/` (index.html + data.js + app.js). Check Vocab gõ từ (Unit 5 + HK1 + Word Form), 3 đề (Unit 5, HK1 Đề 1, Đề 2), đề tương tự A/B, bài mở rộng; đồng hồ 35 phút, roster/random/điểm riêng (data-tools="board"), cầu nối pu:ready, PU_GETSCORE. Giọng đọc = Web Speech en-GB (chưa có mp3); script bài nghe tự soạn lại. Unit 5 câu 6 đề gốc mơ hồ (đáp án A).

- 09/12: thêm bài J3TCQ2nQH6RDk49dxsx1dw "Vocab check test 1+2 đề HK1" (G7, English, Ôn tập, tt 11.5, sau Test 01/02) — `bai/J3TC…/` (index.html + data.js + app.js, mẫu Test lớp 7 web: data-load + data-tools="board", PU_GETSCORE). 68 câu: A1–A3 Vocab check (nghĩa TV → viết TA, ô từ 14 từ có 2 từ thừa, bấm ô trống rồi bấm từ; chia đôi màn hình ô từ | câu hỏi), B Word form 18 câu (12 câu T1/T2 + 6 luyện thêm), C Viết câu 14 câu (8 câu T1/T2 + 6 luyện thêm). Khung vocab (có đáp án) thu gọn sẵn. Đồng hồ 25'. Có phiếu in PDF trắng đen (đề + đáp án riêng) gửi cô ngoài web.
