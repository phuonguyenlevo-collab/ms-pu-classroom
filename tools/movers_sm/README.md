# Movers · Super Minds 3 (Second Edition) – giáo trình game theo unit

Khung mượn từ `bai/starters-gr/core.js` (giáo trình game Starters) nhưng **nội dung hoàn toàn của sách Super Minds 3** (Cambridge, level Movers).

- `bai/movers-sm/core.js` + `core.css`: engine (Words + 8 game có level/đồng hồ, Grammar G1–G3, 🎧 Listening dùng **audio gốc của sách** có nút ⏸ Tạm dừng / ⏪ 5s / tốc độ / lặp, 📖 Reading chia đôi màn hình, 🗣️ Speaking + ✍️ Writing chấm AI qua `yle-kit.js` (Code.gs action `grade`, khoá GEMINI_KEY), Read along, Sửa lỗi, Key).
- Phần thêm của Movers viết trong `tools/movers_sm/ext.js` rồi chèn vào core.js (đã chèn sẵn; sửa trực tiếp core.js cũng được).
- Mỗi unit `bai/movers-sm/uNN/`: `index.html` (sinh từ `template.html`), `data.js` (window.UNIT: W, G, L, RD, SP, WR, R), `img/` (hình cắt từ Student's Book / Workbook, "b:tên"), `a/` (audio gốc: `sbNNN.mp3` = Student's Book track NNN, `wbNNN.mp3` = Workbook track NNN; nén 64 kbps mono, bài hát 96 kbps).
- Hình học tự vẽ: "s:triangle|square|pentagon|hexagon|circle|side|angle". Twemoji: `bai/movers-sm/img/`.
- Dạng bài tập (L/RD `ex`): mc (ABCD 2×2, nghĩa ẩn đến khi GV bấm), pick, tf, gap (nhiều ô `___`), bank (ô từ), tick (chọn hình), order (sắp dòng), match (nối câu hỏi–trả lời), sort (giỏ), colour (Movers Listening Part 5: tô màu + viết).
- Giọng đọc: `python3 tools/movers_sm/tts.py speech.json` (speech.json = `window.__speechList()` của unit) – Kokoro Heart/Bella/George luân phiên ('hbg'[int(mã,36)%3]); lời thoại theo nhân vật (Ben/Mr Williams/Horax → George).
- Nguồn trên máy cô: `D:\Uyên\TRUNG TÂM\2026-2027\movers\SUPER MINDS Second Edition Level 3\...` (PDF SB/WB/TB, audio SB + WB zip). Audioscript lấy từ TB tr.247+ (Student's Book and Workbook audioscripts).
