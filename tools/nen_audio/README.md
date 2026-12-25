# Giảm dung lượng giọng đọc (đo 25/12/2026, main b2c264f5)

Web 1.008 MB, mp3 927,8 MB (59.675 file). CHƯA áp dụng: chờ chị nghe thử + luồng theme Tết xong.

1. **Không đụng tiếng**: `repack.py` bỏ phần đệm trống trong mp3 (giải mã ra giống từng mẫu, đã so 1.500 file): −16 MB.
   Bỏ file trùng y hệt (sau repack 12.127 file): −81 MB. Phải sửa đường dẫn: `voice/<id>/` trong pu-kit và
   các world (đã có sẵn cơ chế `SW_AUDIO2` + `SW_CFG.au2` để dùng lại file của Starters World).
2. **Nén nhẹ** câu từ 8.000 byte (~1,3 giây) trở lên, trừ audio gốc của sách (>400 KB): `libmp3lame -q:a 8 -cutoff 11000 -compression_level 0` → còn ~85%, −94 MB. Từ lẻ để nguyên.
3. Nén mạnh 32 kbps: còn ~68%, nhưng LAME cắt tiếng trên 8 kHz khoảng 12 dB (âm s, sh, th đục đi). 40 kbps kém hơn cách 2 ở cùng cỡ.

Lấy lại bản gốc: trước khi áp dụng đặt nhánh `giong-goc` tại commit main cuối cùng còn bản gốc.

## Chị chốt 25/12/2026: từ lẻ giữ nguyên, câu dài nén mạnh, với điều kiện vẫn nghe rõ, không sai âm
Cho máy (Whisper base.en, sherpa-onnx) chép lại câu trước/sau khi nén 32k (`kiem_tra_nghe.py`):
- Heart + Bella: 80 câu, 714 từ, 0 từ khác → nén 32k (`-b:a 32k -compression_level 0`; đừng thêm -cutoff, có câu máy nghe nhầm).
- George: 150 câu, 18 câu chép khác (nén nhẹ cũng 9/110) → **George giữ nguyên, không nén**. Emma ở góc IELTS chưa thử → giữ nguyên.
- Dự kiến web còn ~760 MB.
Khi áp dụng thật: chép lại TỪNG câu Heart/Bella trước và sau; câu nào khác thì giữ bản gốc.
Gợi ý dọn thêm: `voice/` có một ít file thu nhầm mã lệnh ("prefers reduced motion reduce", "td cell"…).

## ĐÃ ÁP DỤNG 25/12/2026 (web 971 MB → khoảng 807 MB)
- Bản gốc 48 kbps trước khi nén: lịch sử git, commit cha của commit "Nén nhẹ web". Lấy lại 1 file: `git checkout <commit cha> -- <đường dẫn>`.
- 27.979 câu Heart/Bella được máy (Moonshine base, sherpa-onnx) chép lại trước và sau; 1.938 câu chép khác (đa số chỉ khác cách ghi số, dấu nháy) giữ 48 kbps. George và từ lẻ giữ nguyên tiếng.
- Lưu ý khi so: đường dẫn bản gốc phải là tuyệt đối (lần đầu so nhầm bản nén với chính nó).
- **Bài mới**: thu xong chạy `nen <tạm> <danh sách file mới>` rồi so, rồi `thay <tạm>`. Bài dùng pu-kit data-voice: sau finalize.py chạy `gom`.
