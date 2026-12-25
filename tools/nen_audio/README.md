# Giảm dung lượng giọng đọc (đo 25/12/2026, main b2c264f5)

Web 1.008 MB, mp3 927,8 MB (59.675 file). CHƯA áp dụng: chờ chị nghe thử + luồng theme Tết xong.

1. **Không đụng tiếng**: `repack.py` bỏ phần đệm trống trong mp3 (giải mã ra giống từng mẫu, đã so 1.500 file): −16 MB.
   Bỏ file trùng y hệt (sau repack 12.127 file): −81 MB. Phải sửa đường dẫn: `voice/<id>/` trong pu-kit và
   các world (đã có sẵn cơ chế `SW_AUDIO2` + `SW_CFG.au2` để dùng lại file của Starters World).
2. **Nén nhẹ** câu từ 8.000 byte (~1,3 giây) trở lên, trừ audio gốc của sách (>400 KB): `libmp3lame -q:a 8 -cutoff 11000 -compression_level 0` → còn ~85%, −94 MB. Từ lẻ để nguyên.
3. Nén mạnh 32 kbps: còn ~68%, nhưng LAME cắt tiếng trên 8 kHz khoảng 12 dB (âm s, sh, th đục đi). 40 kbps kém hơn cách 2 ở cùng cỡ.

Lấy lại bản gốc: trước khi áp dụng đặt nhánh `giong-goc` tại commit main cuối cùng còn bản gốc.
