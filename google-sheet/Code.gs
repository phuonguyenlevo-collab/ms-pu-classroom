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
const COT_BAI = ['Mã bài', 'Khối', 'Môn', 'Loại', 'Tên bài', 'Mô tả', 'Ẩn', 'Thứ tự', 'Đường dẫn', 'Ôn tập/Dạy học', 'Tài liệu tải về'];
const SHEET_CLIP = 'Clip luyện nói';
const COT_CLIP = ['Mã video', 'Tên clip', 'Nguồn', 'Cập nhật', 'Script 1', 'Script 2', 'Script 3', 'Script 4'];
// Bài giao riêng từng học sinh (web: Giáo viên → Giao bài tập)
const SHEET_GIAO = 'Bài giao';
const COT_GIAO = ['Mã', 'Học sinh', 'Bài', 'Hạn', 'Tình trạng', '% đã làm', 'Mở link lúc', 'Làm xong lúc', 'Số phút', 'Câu đúng', 'Tổng câu', 'Từ sai', 'Giao lúc', 'Nội dung bài', 'Chi tiết'];
const THU_MUC = 'Ms.Pu Classroom · Tài liệu cho học sinh';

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
    return out_({ lessons: v.map(r => ({ id: String(r[0]), g: Number(r[1]), mon: r[2], loai: r[3], ten: r[4], mota: r[5], an: r[6] === true || r[6] === 'TRUE' || r[6] === 'x', tt: Number(r[7]) || 0, path: r[8], kieu: r[9] || '', files: files_(r[10]) })) });
  }
  if (p.action === 'results') {
    if (p.pin !== MAT_KHAU) return out_({ error: 'Sai mật khẩu' });
    const sh = sheet_(SHEET_KQ, COT_KQ);
    const v = sh.getDataRange().getValues().slice(1);
    const rows = v.slice(-5000).map(r => ({ t: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), ten: r[1], id: r[2], bai: r[3], khoi: r[4], loai: r[5], che_do: r[6], diem: r[7], tong: r[8], phut: r[9] }));
    return out_({ rows });
  }
  // Clip luyện shadowing/dictation: cô dán script 1 lần, ai mở cũng có sẵn
  if (p.action === 'clips') {
    const v = sheet_(SHEET_CLIP, COT_CLIP).getDataRange().getValues().slice(1).filter(r => r[0]);
    return out_({ clips: v.map(r => ({ id: String(r[0]), title: String(r[1]), by: String(r[2]), upd: String(r[3]) })) });
  }
  if (p.action === 'clip') {
    const r = sheet_(SHEET_CLIP, COT_CLIP).getDataRange().getValues().slice(1).find(r => String(r[0]) === p.id);
    return out_(r ? { clip: Object.assign(JSON.parse(r.slice(4).join('')), { id: String(r[0]), upd: String(r[3]) }) } : { clip: null });
  }
  // Học sinh mở link giao bài: chỉ trả đúng bài của mã đó, không kèm kết quả hay bài của bạn khác
  if (p.action === 'giao') {
    const r = sheet_(SHEET_GIAO, COT_GIAO).getDataRange().getValues().slice(1).find(x => String(x[0]) === String(p.id || '').toUpperCase());
    if (!r) return out_({ giao: null });
    return out_({ giao: Object.assign(JSON.parse(r[13]), { id: String(r[0]) }, r[4] === 'Đã xong' ? { da: 1 } : {}) });
  }
  if (p.action === 'check') return out_({ ok: p.pin === MAT_KHAU });
  return out_({ ok: true, hello: 'Ms.Uyên (Pu) Classroom' });
}

function doPost(e) {
  // AI chấm speaking (Movers/Flyers): xử lý TRƯỚC khoá để không chặn việc ghi kết quả
  let d0 = {};
  try { d0 = JSON.parse(e.postData.contents || '{}'); } catch (x) {}
  if (d0.action === 'grade') return out_(grade_(d0));
  if (d0.action === 'ielts') return out_(ielts_(d0));
  if (d0.action === 'setAIKey') {
    if (d0.pin !== MAT_KHAU) return out_({ error: 'Sai mật khẩu' });
    PropertiesService.getScriptProperties().setProperty('GEMINI_KEY', String(d0.key || '').trim());
    return out_({ ok: true, test: grade_({ q: 'What colour is the sky?', ans: 'The sky are blue.', level: 'movers', model_answer: 'The sky is blue.' }) });
  }
  if (d0.action === 'aiStatus') return out_({ ok: true, ai: !!PropertiesService.getScriptProperties().getProperty('GEMINI_KEY') });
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
      const rows = (d.lessons || []).map(l => [l.id, l.g, l.mon, l.loai, l.ten, l.mota, l.an ? 'x' : '', l.tt, l.path, l.kieu || '', (l.files && l.files.length) ? JSON.stringify(l.files) : '']);
      if (rows.length) sh.getRange(2, 1, rows.length, COT_BAI.length).setValues(rows);
      return out_({ ok: true, n: rows.length, v: 3 });
    }
    if (/^giao/.test(d.action || '')) return out_(giao_(d));
    if (d.action === 'saveClip' || d.action === 'delClip') {
      if (d.pin !== MAT_KHAU) return out_({ error: 'Sai mật khẩu' });
      const c = d.clip || {}, id = String(c.id || '');
      if (!/^[\w-]{11}$/.test(id)) return out_({ error: 'Mã video chưa đúng' });
      const sh = sheet_(SHEET_CLIP, COT_CLIP), N = COT_CLIP.length;
      sh.getRange(1, 1, sh.getMaxRows(), N).setNumberFormat('@'); // giữ nguyên chữ, không tự đổi thành số/ngày
      const at = sh.getDataRange().getValues().findIndex((r, i) => i && String(r[0]) === id);
      if (d.action === 'delClip') { if (at > 0) sh.deleteRow(at + 1); return out_({ ok: true }); }
      const js = JSON.stringify({ off: Number(c.off) || 0, cues: c.cues || [], voc: c.voc || [] });
      if (js.length > 180000) return out_({ error: 'Script dài quá, chị chọn clip ngắn hơn nhé' });
      const upd = new Date().toISOString(), row = [id, String(c.title || '').slice(0, 200), String(c.by || '').slice(0, 200), upd];
      for (let i = 0; i < 4; i++) row.push(js.slice(i * 45000, (i + 1) * 45000));
      sh.getRange(at > 0 ? at + 1 : sh.getLastRow() + 1, 1, 1, N).setValues([row]);
      return out_({ ok: true, upd });
    }
    if (d.action === 'upload') {
      // Cô tải file mềm lên: lưu vào thư mục Drive riêng, ai có link đều tải được
      if (d.pin !== MAT_KHAU) return out_({ error: 'Sai mật khẩu' });
      const blob = Utilities.newBlob(Utilities.base64Decode(d.data), d.mime || 'application/octet-stream', String(d.name || 'tai-lieu').slice(0, 150));
      const f = folder_().createFile(blob);
      f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return out_({ ok: true, n: f.getName(), u: 'https://drive.google.com/uc?export=download&id=' + f.getId(), xem: f.getUrl(), id: f.getId(), v: 3 });
    }
    return out_({ error: 'Không hiểu yêu cầu' });
  } finally {
    lock.releaseLock();
  }
}

/* ===== Bài giao riêng từng học sinh =====
   giaoLuu (mật khẩu): tạo hoặc sửa bài · giaoList (mật khẩu): cả bảng theo dõi · giaoXoa (mật khẩu) · giaoTra (mật khẩu): kết quả trả từ vựng tại lớp
   giaoBao (trang học sinh, chỉ cần đúng mã): báo đang làm tới đâu / đã xong. Đã xong thì không bị đổi ngược lại. */
function giao_(d) {
  const sh = sheet_(SHEET_GIAO, COT_GIAO), N = COT_GIAO.length;
  const V = sh.getDataRange().getValues();
  const at = V.findIndex((r, i) => i && String(r[0]) === String(d.id || '').toUpperCase());
  const txt = (x, n) => String(x == null ? '' : x).slice(0, n).replace(/^[=+\-@]+/, '');
  const so = x => Math.max(0, Math.min(99999, Math.round(Number(x) || 0)));
  const ghi = (row, vals) => { const g = sh.getRange(row, 1, 1, N); g.setNumberFormat('@'); g.setValues([vals.map(String)]); };
  const now = new Date().toISOString();
  const f = x => { try { return JSON.parse(x) || {}; } catch (e) { return {}; } };
  if (d.action === 'giaoBao') {
    if (at < 1) return { error: 'Không có bài này' };
    const r = V[at], cu = r[4] === 'Đã xong';
    if (cu && f(r[13]).kind === 'tra') return { ok: true }; // trả từ vựng chỉ tính lần nộp đầu
    if (!r[6]) r[6] = now;
    if (d.xong) { r[4] = 'Đã xong'; r[5] = 100; r[7] = now; }
    else if (!cu) { r[4] = 'Đang làm'; r[5] = Math.min(99, so(d.p)); }
    if (d.xong || !cu) {
      r[8] = so(d.min); r[9] = so(d.ok); r[10] = so(d.tot);
      const sai = {}; Object.keys(d.sai || {}).slice(0, 60).forEach(k => { sai[txt(k, 60)] = so(d.sai[k]); });
      r[11] = Object.keys(sai).join(', ').slice(0, 1000);
      const tra = (f(r[14]).tra) || []; // giữ các lần trả bài tại lớp
      r[14] = JSON.stringify({ sai, chep: so(d.chep), tra });
    }
    ghi(at + 1, r);
    return { ok: true };
  }
  if (d.pin !== MAT_KHAU) return { error: 'Sai mật khẩu' };
  if (d.action === 'giaoList') {
    return { ok: true, giao: V.slice(1).filter(r => r[0]).slice(-400).map(r => ({ id: String(r[0]), st: r[4], p: Number(r[5]) || 0, mo: r[6], xong: r[7], min: Number(r[8]) || 0, ok: Number(r[9]) || 0, tot: Number(r[10]) || 0, luc: r[12], bai: f(r[13]), ct: f(r[14]) })) };
  }
  if (d.action === 'giaoTra') { // cô cho trả từ vựng tại lớp: lưu 10 lần gần nhất
    if (at < 1) return { error: 'Không có bài này' };
    const r = V[at], ct = f(r[14]), k = d.kq || {}, sai = {};
    Object.keys(k.sai || {}).slice(0, 60).forEach(w => { sai[txt(w, 60)] = so(k.sai[w]); });
    ct.tra = (ct.tra || []).concat([{ luc: now, ok: so(k.ok), tot: so(k.tot), sai, kieu: (k.kieu || []).slice(0, 5).map(x => txt(x, 10)) }]).slice(-10);
    r[14] = JSON.stringify(ct);
    ghi(at + 1, r);
    return { ok: true, tra: ct.tra };
  }
  if (d.action === 'giaoXoa') { if (at > 0) sh.deleteRow(at + 1); return { ok: true }; }
  if (d.action === 'giaoLuu') {
    const b = d.bai || {};
    if (!b.name) return { error: 'Chưa có tên học sinh' };
    // sửa lời nhắn, hạn, theme (giu) thì giữ dấu cũ để bé đang làm dở không phải làm lại từ đầu
    b.upd = d.giu && at > 0 ? JSON.parse(V[at][13]).upd : now;
    const js = JSON.stringify(b);
    if (js.length > 48000) return { error: 'Bài dài quá, chị bớt từ rồi giao thành 2 bài nha' };
    let r;
    if (at > 0) { r = V[at]; }
    else {
      const C = 'ABCDEFGHJKMNPQRSTUVWXYZ', S = C + '23456789';
      let id; do { id = C[Math.floor(Math.random() * C.length)]; for (let i = 0; i < 5; i++) id += S[Math.floor(Math.random() * S.length)]; } while (V.some(x => String(x[0]) === id));
      r = [id, '', '', '', 'Chưa mở', 0, '', '', '', '', '', '', now, '', ''];
    }
    r[1] = txt(b.name, 60); r[2] = txt(b.title, 200); r[3] = txt(b.due, 10); r[13] = js;
    if (at > 0 && d.lai) { r[4] = 'Chưa mở'; r[5] = 0; const tra = f(r[14]).tra || []; [6, 7, 8, 9, 10, 11].forEach(i => { r[i] = ''; }); r[14] = JSON.stringify({ tra }); }
    ghi(at > 0 ? at + 1 : sh.getLastRow() + 1, r);
    return { ok: true, id: String(r[0]), upd: b.upd };
  }
  return { error: 'Không hiểu yêu cầu' };
}

/* ===== AI chấm câu trả lời speaking =====
   Cần 1 khoá Gemini miễn phí (aistudio.google.com → Get API key). Cô dán khoá ở ô "🤖 Cài AI chấm" trong bài (cần mật khẩu GV),
   web tự cất vào Script Properties (GEMINI_KEY) — khoá KHÔNG nằm trong code. */
const AI_MODELS = ['gemini-flash-latest', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];
function grade_(d) {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY');
  if (!key) return { error: 'nokey' };
  const cut = (x, n) => String(x == null ? '' : x).slice(0, n);
  const level = cut(d.level || 'movers', 20);
  const prompt = [
    'You are a kind, encouraging Cambridge YLE (' + level + ') speaking examiner for Vietnamese children aged 8-11.',
    'The child answered a question about a picture. Grade the answer.',
    'Picture facts: ' + cut(d.context, 2500),
    'Question: ' + cut(d.q, 300),
    'Model answer: ' + cut(d.model_answer, 300),
    'Useful words: ' + cut(Array.isArray(d.keywords) ? d.keywords.join(', ') : d.keywords, 300),
    'Child\'s answer (may come from speech recognition, so ignore capital letters and punctuation): "' + cut(d.ans, 400) + '"',
    'Rules: score 0-10 (10 = correct meaning AND correct grammar AND a full sentence; 7-9 = right meaning with small grammar slips or a short answer; 4-6 = partly right; 0-3 = wrong or off-topic). ' +
    'Judge content against the picture facts. Accept any true, sensible answer, not only the model answer. ' +
    (d.free
      ? 'This is an open question (describe the picture in 3-5 sentences): reward correct picture words and more correct sentences (1 good sentence = max 5, 3+ good sentences = 8-10). "corrected" = ALL the child\'s sentences kept in order, each fixed for grammar (drop only sentences that are false about the picture). '
      : '"corrected" = the child\'s own answer rewritten with correct grammar as ONE full simple sentence at ' + level + ' level (keep their idea if it is true; if the idea is wrong, give a correct sentence). ') +
    '"errors" = list of short items "wrong → right" for grammar/word mistakes (empty if none). ' +
    '"tip_vi" = one short friendly tip in Vietnamese (max 25 words) explaining the main grammar point. ' +
    '"praise" = 2-5 cheerful English words.',
    'Reply with JSON only: {"score":0,"ok":true,"corrected":"","errors":[],"tip_vi":"","praise":""}'
  ].join('\n');
  const body = { contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, responseMimeType: 'application/json' } };
  let last = '';
  for (const m of AI_MODELS) {
    try {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
        method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true,
        headers: { 'x-goog-api-key': key }
      });
      const code = r.getResponseCode();
      if (code !== 200) { last = code + ' ' + cut(r.getContentText(), 200); if (code === 400 || code === 401 || code === 403) { if (/API key/i.test(last)) break; } continue; }
      const j = JSON.parse(r.getContentText());
      const t = j.candidates[0].content.parts.map(p => p.text || '').join('');
      const o = JSON.parse(t.replace(/^```json|```$/g, '').trim());
      o.score = Math.max(0, Math.min(10, Number(o.score) || 0));
      o.ok = o.score >= 7;
      o.model = m;
      return o;
    } catch (x) { last = String(x); }
  }
  return { error: 'ai', detail: cut(last, 300) };
}

/* ===== AI chấm IELTS (mục IELTS tự học) =====
   Dùng chung khoá GEMINI_KEY. Chấm theo IELTS Writing / Speaking Band Descriptors (public version, 05/2023).
   mode: 'sentence' (đặt câu với cụm) · 'para' (1 đoạn) · 'essay' (cả bài Task 1/2) · 'speak' (Speaking Part 3, từ bản chép lời) */
const IELTS_W = [
  'TA (Task 1 Task Achievement): 9 all requirements fully met; 8 key features well selected and illustrated; 7 clear overview, main trends/differences identified, key features highlighted but could be more fully extended; 6 overview attempted, key features covered but not adequately developed, some irrelevant/inaccurate detail; 5 no clear overview, details mechanical, may lack data; 4 few key features, format may be inappropriate.',
  'TR (Task 2 Task Response): 9 prompt fully explored in depth, clear fully developed position; 8 sufficiently addressed, well-developed position, relevant extended ideas with occasional lapses; 7 main parts addressed, clear position throughout, ideas extended and supported but may over-generalise/lack focus; 6 main parts addressed though some more than others, relevant position but conclusions may be unclear, some ideas underdeveloped; 5 partly addressed, position not always clear, limited ideas, irrelevant detail; 4 minimal/tangential, position hard to find.',
  'CC: 9 effortless to follow, cohesion attracts no attention, skilful paragraphing; 8 logical sequencing, cohesion well managed, occasional lapses; 7 clear progression throughout, range of cohesive devices used flexibly with some inaccuracy/over-under use, clear central topic per paragraph; 6 generally coherent, cohesive devices effective but mechanical or faulty, referencing not always clear, paragraphing not always logical; 5 organisation evident but not wholly logical, limited/overused devices, inadequate paragraphing; 4 not coherently arranged, basic inaccurate devices.',
  'LR: 9 wide range, natural, sophisticated control, rare minor slips; 8 wide resource used fluently and flexibly, skilful less common/idiomatic items, occasional errors in word choice/collocation; 7 sufficient for flexibility and precision, some less common items, awareness of style and collocation, occasional errors in word choice, spelling or word formation; 6 adequate range, attempts less common vocabulary with some inaccuracy, some spelling/word-formation errors not impeding; 5 limited, minimally adequate, frequent simplifications, noticeable errors may cause difficulty; 4 basic, repetitive, errors may impede meaning.',
  'GRA: 9 wide range with full flexibility and accuracy, rare slips; 8 wide range flexibly used, majority of sentences error-free, occasional non-systematic errors; 7 variety of complex structures with some flexibility, frequent error-free sentences, good control though a few errors persist; 6 mix of simple and complex forms with limited flexibility, errors in complex sentences rarely impede; 5 limited range, complex sentences attempted but faulty, frequent errors may cause difficulty; 4 very limited range, mainly simple sentences, frequent errors.'
].join('\n');
const IELTS_S = [
  'FC: 9 fluent, only very occasional repetition/self-correction; 8 fluent, occasional hesitation for content; 7 speaks at length without noticeable effort, some language-related hesitation, flexible discourse markers; 6 willing to speak at length, coherence occasionally lost through repetition/self-correction/hesitation, markers not always appropriate; 5 maintains flow but relies on repetition, slow speech, overuse of connectives; 4 noticeable pauses, frequent repetition.',
  'LR: 9 full flexibility and precision, idiomatic; 8 wide resource, skilful less common and idiomatic items, occasional inaccuracies; 7 flexible across topics, some less common/idiomatic vocabulary, awareness of style and collocation with some inappropriate choices, effective paraphrase; 6 sufficient to discuss at length, meaning clear despite inappropriacies, paraphrases with some success; 5 limited flexibility, paraphrase attempted with mixed success; 4 sufficient for familiar topics only, frequent errors.',
  'GRA: 9 precise and accurate structures throughout; 8 wide range flexibly used, majority error-free; 7 range of complex structures with some flexibility, frequent error-free sentences, some errors persist; 6 mix of short and complex forms, limited flexibility, errors in complex structures rarely impede; 5 basic forms fairly controlled, complex structures limited and error-prone; 4 basic sentences, rare subordination, frequent errors.'
].join('\n');
function ieltsRound_(x) { const f = Math.floor(x), d = x - f; return d < 0.25 ? f : d < 0.75 ? f + 0.5 : f + 1; }
function ielts_(d) {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY');
  if (!key) return { error: 'nokey' };
  const cut = (x, n) => String(x == null ? '' : x).slice(0, n);
  const mode = cut(d.mode, 10), task = Number(d.task) === 1 ? 1 : 2;
  const wc = String(d.text || '').trim().split(/\s+/).filter(String).length;
  let prompt;
  if (mode === 'sentence') {
    prompt = ['You are a strict but kind IELTS Writing teacher (examiner-trained). The learner is a Vietnamese English teacher aiming for band 7+.',
      'Task: write ONE sentence using the target phrase correctly and naturally (academic IELTS style).',
      'Target phrase: "' + cut(d.phrase, 120) + '" (meaning in Vietnamese: ' + cut(d.vi, 120) + ')',
      'Learner sentence: "' + cut(d.text, 600) + '"',
      'If the Vietnamese text starts with "Dịch câu:", the task is to TRANSLATE that Vietnamese sentence into natural English using the target phrase (adapting the subject/form of the phrase is fine); also judge whether the meaning of the translation is accurate.',
      'Check: (1) is the target phrase actually used (inflected forms fine)? (2) is it used with the right meaning, collocation and grammar pattern? (3) grammar, spelling, punctuation, naturalness.',
      'score 0-10: 9-10 correct, natural, band-7+ sentence; 7-8 correct with tiny slips; 4-6 phrase used but awkward/grammar errors; 0-3 phrase missing or misused.',
      'Reply JSON only: {"score":0,"ok":true,"used":true,"corrected":"learner sentence fixed (keep her idea)","errors":[{"wrong":"","right":"","why":"short reason in Vietnamese"}],"better":"one upgraded band-8 version","tip_vi":"one short tip in Vietnamese (max 30 words)"}'].join('\n');
  } else if (mode === 'speak') {
    prompt = ['You are a certified IELTS Speaking examiner. Assess this Part 3 answer using ONLY the official IELTS Speaking Band Descriptors (public version) summarised here:', IELTS_S,
      'The answer is a speech-recognition transcript, so ignore punctuation/capitals and do not assess pronunciation.',
      'Question: ' + cut(d.q, 300), 'Answer transcript: "' + cut(d.text, 2500) + '"',
      'Give whole-number bands 0-9 for FC, LR, GRA, each with a one-sentence justification in Vietnamese quoting the descriptor wording that decided it. Be realistic, not generous.',
      'Reply JSON only: {"crit":{"FC":{"band":0,"why":""},"LR":{"band":0,"why":""},"GRA":{"band":0,"why":""}},"errors":[{"wrong":"","right":"","why":""}],"improved":"a natural band-8 answer to the same question (60-90 words) reusing her ideas","next_vi":"2 concrete tips in Vietnamese to reach the next band"}'].join('\n');
  } else {
    const isPart = mode === 'para';
    prompt = ['You are a certified IELTS Writing examiner. Assess the response using ONLY the official IELTS Writing Band Descriptors (public version, May 2023), summarised here:', IELTS_W,
      'This is Academic Writing Task ' + task + '. Use ' + (task === 1 ? 'TA (Task Achievement)' : 'TR (Task Response)') + ' as the first criterion (key "TA").',
      task === 1 ? 'Task 1 must be at least 150 words, report main features with an overview, and make comparisons; check figures against the chart data if given.' : 'Task 2 must be at least 250 words and answer every part of the question with a clear position.',
      isPart ? ('IMPORTANT: this is only ONE PARAGRAPH, not a full essay. Instruction given to the learner: "' + cut(d.ask, 300) + '". Estimate the bands the paragraph would deserve if the rest of the essay were of the same quality; do NOT penalise length or missing other paragraphs.') : ('Word count: ' + wc + '.'),
      'Task prompt: ' + cut(d.prompt, 800), d.chart ? ('Chart data (JSON): ' + cut(d.chart, 1500)) : '',
      'Response:\n"""' + cut(d.text, 6000) + '"""',
      'Give whole-number bands 0-9 per criterion. For each, "why" = 1-2 sentences in Vietnamese naming the band-descriptor features that decided it (e.g. "có overview rõ, nhưng chi tiết chưa mở rộng → 7"). Be realistic like a real examiner, not generous.',
      'errors: up to 10 most important language errors {"wrong","right","why" (Vietnamese)}. upgrades: up to 6 {"from","to"} replacing plain wording with band-8 collocations. next_vi: 2-3 concrete steps in Vietnamese to reach the next band. improved: ' + (isPart ? 'a rewritten band-8 version of the paragraph' : 'a rewritten band-8 version of the weakest paragraph') + '.',
      'Reply JSON only: {"crit":{"TA":{"band":0,"why":""},"CC":{"band":0,"why":""},"LR":{"band":0,"why":""},"GRA":{"band":0,"why":""}},"errors":[],"upgrades":[],"next_vi":"","improved":""}'].join('\n');
  }
  const body = { contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: 0.1, responseMimeType: 'application/json' } };
  let last = '';
  for (const m of AI_MODELS) {
    try {
      const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
        method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true, headers: { 'x-goog-api-key': key }
      });
      const code = r.getResponseCode();
      if (code !== 200) { last = code + ' ' + cut(r.getContentText(), 200); if (/API key/i.test(last)) break; continue; }
      const j = JSON.parse(r.getContentText());
      const o = JSON.parse(j.candidates[0].content.parts.map(p => p.text || '').join('').replace(/^```json|```$/g, '').trim());
      o.model = m;
      if (mode === 'sentence') { o.score = Math.max(0, Math.min(10, Number(o.score) || 0)); o.ok = o.score >= 7; return o; }
      const ks = Object.keys(o.crit || {});
      ks.forEach(k => { o.crit[k].band = Math.max(0, Math.min(9, Math.round(Number(o.crit[k].band) || 0))); });
      o.overall = ieltsRound_(ks.reduce((s, k) => s + o.crit[k].band, 0) / (ks.length || 1));
      o.wc = wc;
      return o;
    } catch (x) { last = String(x); }
  }
  return { error: 'ai', detail: cut(last, 300) };
}

function files_(x) {
  if (!x) return [];
  try { const a = JSON.parse(x); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
function folder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  const it = DriveApp.getFoldersByName(THU_MUC);
  const fd = it.hasNext() ? it.next() : DriveApp.createFolder(THU_MUC);
  props.setProperty('FOLDER_ID', fd.getId());
  return fd;
}

// Chạy hàm này 1 lần sau khi dán code mới (chọn "capQuyenDrive" rồi bấm ▷ Chạy) để cho phép web cất file mềm vào Google Drive của chị.
function capQuyenDrive() {
  Logger.log('Thư mục tài liệu: ' + folder_().getUrl());
}

// Chạy hàm này 1 lần sau khi dán code mới (chọn "capQuyenAI" rồi bấm ▷ Chạy) để cho phép script gọi AI chấm speaking.
function capQuyenAI() {
  Logger.log(UrlFetchApp.fetch('https://generativelanguage.googleapis.com/', { muteHttpExceptions: true }).getResponseCode());
  Logger.log(JSON.stringify(grade_({ q: 'What colour is the sky?', ans: 'The sky are blue.', level: 'movers', model_answer: 'The sky is blue.' })));
}

// Chạy hàm này 1 lần (chọn "taoSheet" rồi bấm ▷ Chạy) để cấp quyền và tạo sẵn bảng.
// Xem link Google Sheet ở "Nhật ký thực thi".
function taoSheet() {
  sheet_(SHEET_KQ, COT_KQ);
  sheet_(SHEET_BAI, COT_BAI);
  sheet_(SHEET_GIAO, COT_GIAO);
  Logger.log('Google Sheet kết quả: ' + ss_().getUrl());
}
