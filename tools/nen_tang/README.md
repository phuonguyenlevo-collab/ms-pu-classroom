# Ngữ pháp nền tảng (mục Grammar)
Engine chung `bai/nen-tang/core.js` + `core.css`; mỗi chủ điểm 1 thư mục: `index.html`, `data.js` (các chặng học), `practice.js` (Phòng luyện theo dạng bài).
Đáp án đúng của `mc`/`two` luôn viết đầu tiên, máy tự xáo và chia đều A B C D. Khung từ tự xáo khác thứ tự câu.
1. `node tools/nen_tang/speech.js <bài> /tmp/speech.json` → soát lỗi + gom câu cần đọc (thêm tham số 1 để in hết câu đúng).
2. `bash tools/nen_tang/tts.sh` → thu 2 giọng nữ Heart/Bella (không dùng George: đọc từ lẻ bị méo) vào `bai/nen-tang/audio/`, cập nhật `audio.js` (file chung cho mọi bài).
3. Động từ có dạng viết giống nhưng đọc khác (read quá khứ) thì thêm vào bảng `R` trong `tts.sh`. Mỗi bài một khung cảnh riêng: thêm `GN_SCENE.<tên>` trong `bai/nen-tang/scenes.js` rồi đặt `scene:"<tên>"` trong `window.LESSON` (chị dặn: không dùng lại khung leo núi cho mọi bài).

4. Khung bên trong bài: mỗi cảnh thêm `.tên .stagew`, `.tên .pgx` và kiểu chữ cái A B C D ở cuối `core.css`. Sửa file chung thì tăng `?v=` trong index.html của MỌI bài. Class hoạt hình của cảnh luôn viết `svg .x` để không trùng class của bài.

Câu sửa lỗi (`fx`): lỗi gồm nhiều chữ thì nối bằng `~` trong `q` để thành một cụm bấm được, ví dụ q `If it will~snow, we will~make a snowman.`, w `will snow`, a `snows`. Nối luôn vài cụm đúng để HS không đoán ra chỗ sai.

Thẻ html của bài: `<html … data-notone="khung" data-novuon>` (giữ cảnh riêng, buổi tối tự dịu theo lựa chọn của chị). Chép index.html của bài gần nhất là có sẵn.
