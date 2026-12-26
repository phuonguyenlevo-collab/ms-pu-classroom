// Cloudflare Worker "pu-kho": phát file mp3 công khai từ bucket R2 (binding BUCKET). Chỉ đọc, không cho ghi/xoá/liệt kê.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Range', 'Access-Control-Expose-Headers': 'Content-Length, Content-Range' };
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: CORS });
    let key;
    try { key = decodeURIComponent(new URL(req.url).pathname.slice(1)); } catch { return new Response('Bad request', { status: 400, headers: CORS }); }
    if (!/\.mp3$/i.test(key)) return new Response('Not found', { status: 404, headers: CORS });
    const none = () => new Response('Not found', { status: 404, headers: { ...CORS, 'Cache-Control': 'no-store' } });
    const head = (o, len) => ({ ...CORS, 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', ETag: o.httpEtag, 'Cache-Control': 'public, max-age=604800', 'Content-Length': String(len) });

    if (req.method === 'HEAD') {
      const o = await env.BUCKET.head(key);
      return o ? new Response(null, { headers: head(o, o.size) }) : none();
    }
    // iPad/iPhone bắt buộc máy chủ hiểu "Range" thì mới phát mp3
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
    if (m && (m[1] || m[2])) {
      const info = await env.BUCKET.head(key);
      if (!info) return none();
      const size = info.size;
      const from = m[1] ? +m[1] : Math.max(0, size - +m[2]);
      const to = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
      if (from > to) return new Response(null, { status: 416, headers: { ...CORS, 'Content-Range': `bytes */${size}` } });
      const o = await env.BUCKET.get(key, { range: { offset: from, length: to - from + 1 } });
      if (!o) return none();
      return new Response(o.body, { status: 206, headers: { ...head(o, to - from + 1), 'Content-Range': `bytes ${from}-${to}/${size}` } });
    }
    const o = await env.BUCKET.get(key);
    return o ? new Response(o.body, { headers: head(o, o.size) }) : none();
  },
};
