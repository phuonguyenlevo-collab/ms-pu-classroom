# Giọng đọc 3 giọng Kokoro (từ 17/12/2026)

Chị Uyên chọn 3 giọng, dùng luân phiên trong mọi bài (kể cả trong 1 bài):
- **h = Heart** `af_heart` (Mỹ, ấm áp, lang en-us)
- **b = Bella** `af_bella` (Mỹ, tươi vui, en-us)
- **g = George** `bm_george` (Anh, giọng nam, en-gb)

Không dùng `bf_emma` nữa (chị chê ngang, thiếu cảm xúc). Tốc độ 0.9, `loudnorm=I=-16:TP=-1.5`, mp3 mono 48k.
Giọng của mỗi câu = `'hbg'[int(mã_file,36) % 3]` (mã_file = djb2 base36 như bài đang dùng) → tự luân phiên, câu lặp lại luôn cùng giọng.

## Bài mới có hệ mp3 riêng (audio/ + audio.js)
Làm danh sách `[[mã, câu], ...]` như trước rồi: `python3 tools/giong/tts3.py speech.json bai/<id>/audio`

## Bài dùng giọng máy (speechSynthesis) → mp3 qua pu-kit
1. Thêm `data-voice` vào thẻ `<script src="../pu-kit.js" data-id="…">`.
2. pu-kit nạp `voice/<id>/list.js` (`window.PU_VOICE` = danh sách mã); câu nào có `voice/<id>/<mã>.mp3` thì phát mp3, còn lại giọng máy.
   Khoá = chữ thường, bỏ thẻ HTML, chỉ giữ `a-z0-9'`, gộp khoảng trắng; mã = djb2 XOR (như `hsh` các bài).
3. Lấy câu: `jobs.webspeech()` (cands.py lấy mọi chuỗi tiếng Anh trong bài), chạy `gen.py jobs.json`, rồi `finalize.py`.
4. Kiểm tra: `node tools/giong/check.js bai/<id>/index.html '[data-say]' '📝 Sửa bài'` (cần `python3 -m http.server 8765` ở gốc repo) → đếm câu phát mp3 / giọng máy.

## Thu lại bài cũ
`recover.py` / `harv.js` / `nrec.js` tìm lại câu gốc của từng file mp3 (so mã) để thu lại bằng 3 giọng.

## Từ 25/12/2026
`voice/<mã bài>/` chỉ còn list.js; mp3 nằm chung ở `voice/chung/` (xem `tools/nen_audio/`). finalize.py chỉ dùng cho bài mới, chạy xong thì chạy `python3 tools/nen_audio/ap_dung.py gom`.
