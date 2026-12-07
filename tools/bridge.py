"""Gắn 'cầu nối' vào bài: chạy khi pu-kit báo pu:ready (đã biết lớp đông / 1 HS).
Dùng: from bridge import add_bridge, set_tools, sub"""
import re, os
BAI = os.path.join(os.path.dirname(__file__), '..', 'bai')

def path(lid):
    p = os.path.join(BAI, lid, 'index.html')
    return p if os.path.exists(p) else os.path.join(BAI, lid + '.html')

def read(lid): return open(path(lid), encoding='utf-8').read()
def write(lid, s): open(path(lid), 'w', encoding='utf-8').write(s)

def add_bridge(s, code, marker='/* ===== cầu nối Ms.Uyên (Pu) Classroom ===== */'):
    """Chèn code vào cuối script nội tuyến cuối cùng (trước thẻ pu-kit)."""
    if marker in s:
        s = re.sub(re.escape(marker) + r'.*?/\* ===== hết cầu nối ===== \*/', '', s, flags=re.S)
    k = s.index('pu-kit.js')
    j = s.rindex('</script>', 0, k)
    j = s.rindex('</script>', 0, j) if s[j:k].count('<script') == 1 and 'src=' in s[s.rindex('<script', 0, k):k] and False else j
    # tìm </script> của script nội tuyến cuối cùng trước pu-kit
    for m in reversed(list(re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>.*?</script>', s[:k], flags=re.S))):
        j = m.end() - len('</script>'); break
    # script bọc trong { ... } hoặc (function(){ ... })() → chèn vào TRONG
    body = s[:j]; st = body.rindex('>', 0, body.rindex('</script>', 0) if False else j) if False else None
    m = list(re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>', s[:j]))[-1]
    inner = s[m.end():j]; strip = inner.rstrip()
    lead = inner.lstrip()
    if lead.startswith('{') and strip.endswith('}'):
        j = m.end() + len(strip) - 1
    else:
        mm = re.search(r'\}\s*\)\s*\(\s*\)\s*;?\s*$', strip)
        if re.match(r'\(\s*(?:function\s*\(\s*\)|\(\s*\)\s*=>)\s*\{', lead) and mm:
            j = m.end() + mm.start()
    return s[:j] + '\n' + marker + '\n' + code.strip() + '\n/* ===== hết cầu nối ===== */\n' + s[j:]

def set_tools(s, lid, tools):
    return re.sub(r'(<script src="[./]*pu-kit\.js" data-id="%s")([^>]*)>' % re.escape(lid),
                  lambda m: m.group(1) + re.sub(r'\s*data-tools="[^"]*"', '', m.group(2)) + f' data-tools="{tools}">', s, count=1)

def sub(s, old, new, count=1, need=True):
    if old not in s:
        if need: raise ValueError('không thấy: ' + old[:70])
        return s
    return s.replace(old, new, count)

# chuông Noel chung cho hàm âm thanh đúng/sai của bài
def noel_sound_hook(okexpr):
    return "if(window.PU&&PU.sfx){PU.sfx(%s?'ok':'no');return}" % okexpr
