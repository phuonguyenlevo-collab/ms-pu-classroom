/* =====================================================================
   Ms.Uyên (Pu) Classroom · nơi nhận kết quả học sinh
   Dán toàn bộ file này vào Google Apps Script (Tiện ích mở rộng → Apps Script)
   rồi Triển khai → Ứng dụng web → Ai có quyền truy cập: Bất kỳ ai.
   ===================================================================== */

// Mật khẩu giáo viên: dùng để sửa tên bài và xem kết quả trên web. Chị đổi tuỳ ý.
const MAT_KHAU = '2026';

const SHEET_KQ = 'Kết quả';
const SHEET_BAI = 'Danh sách bài';
const COT_KQ = ['Thời gian', 'Tên học sinh', 'Mã bài', 'Tên bài', 'Khối', 'Hoạt động', 'Chế độ', 'Điểm đúng', 'Tổng câu', 'Số phút'];
const COT_BAI = ['Mã bài', 'Khối', 'Môn', 'Loại', 'Tên bài', 'Mô tả', 'Ẩn', 'Thứ tự', 'Đường dẫn', 'Ôn tập/Dạy học'];

function ss_() {
  // Mở từ Google Sheet thì dùng chính Sheet đó; nếu không, tự tạo 1 Sheet tên "Kết quả Ms.Pu Classroom" trong Drive.
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  ss = SpreadsheetApp.create('Kết quả Ms.Pu Classroom');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}
function sheet_(name, header) {
  const ss = ss_();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(header);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#c9f56b');
    sh.setFrozenRows(1);
  }
  if (sh.getLastColumn() < header.length) {
    sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold').setBackground('#c9f56b');
  }
  return sh;
}
function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'lessons') {
    const sh = sheet_(SHEET_BAI, COT_BAI);
    const v = sh.getDataRange().getValues().slice(1).filter(r => r[0]);
    return out_({ lessons: v.map(r => ({ id: String(r[0]), g: Number(r[1]), mon: r[2], loai: r[3], ten: r[4], mota: r[5], an: r[6] === true || r[6] === 'TRUE' || r[6] === 'x', tt: Number(r[7]) || 0, path: r[8], kieu: r[9] || '' })) });
  }
  if (p.action === 'results') {
    if (p.pin !== MAT_KHAU) return out_({ error: 'Sai mật khẩu' });
    const sh = sheet_(SHEET_KQ, COT_KQ);
    const v = sh.getDataRange().getValues().slice(1);
    const rows = v.slice(-5000).map(r => ({ t: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), ten: r[1], id: r[2], bai: r[3], khoi: r[4], loai: r[5], che_do: r[6], diem: r[7], tong: r[8], phut: r[9] }));
    return out_({ rows });
  }
  if (p.action === 'check') return out_({ ok: p.pin === MAT_KHAU });
  return out_({ ok: true, hello: 'Ms.Uyên (Pu) Classroom' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.action === 'log' && d.row) {
      const r = d.row, sh = sheet_(SHEET_KQ, COT_KQ);
      const clean = x => String(x == null ? '' : x).slice(0, 200).replace(/^[=+\-@]/, "'$&");
      const num = x => (x === '' || x == null || isNaN(Number(x))) ? '' : Number(x);
      sh.appendRow([r.t ? new Date(r.t) : new Date(), clean(r.ten), clean(r.id), clean(r.bai), clean(r.khoi), clean(r.loai), clean(r.che_do), num(r.diem), num(r.tong), num(r.phut)]);
      return out_({ ok: true });
    }
    if (d.action === 'saveLessons') {
      if (d.pin !== MAT_KHAU) return out_({ error: 'Sai mật khẩu' });
      const sh = sheet_(SHEET_BAI, COT_BAI);
      sh.getRange(2, 1, Math.max(sh.getLastRow(), 2), COT_BAI.length).clearContent();
      const rows = (d.lessons || []).map(l => [l.id, l.g, l.mon, l.loai, l.ten, l.mota, l.an ? 'x' : '', l.tt, l.path, l.kieu || '']);
      if (rows.length) sh.getRange(2, 1, rows.length, COT_BAI.length).setValues(rows);
      return out_({ ok: true, n: rows.length, v: 2 });
    }
    return out_({ error: 'Không hiểu yêu cầu' });
  } finally {
    lock.releaseLock();
  }
}

// Chạy hàm này 1 lần (chọn "taoSheet" rồi bấm ▷ Chạy) để cấp quyền và tạo sẵn bảng.
// Xem link Google Sheet ở "Nhật ký thực thi".
function taoSheet() {
  sheet_(SHEET_KQ, COT_KQ);
  sheet_(SHEET_BAI, COT_BAI);
  Logger.log('Google Sheet kết quả: ' + ss_().getUrl());
}
