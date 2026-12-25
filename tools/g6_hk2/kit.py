# -*- coding: utf-8 -*-
# Hàm viết câu hỏi dùng chung cho các unit lớp 6 tập 2
import re
U = lambda s: re.sub(r'\{([A-Za-z]{1,4})\}', r'<u>\1</u>', re.sub(r'<([A-Za-z]{2,3})>', r'<u>\1</u>', s)) # {e} hoặc <th> → gạch chân
def M(q, o, a, g='', **kw): d = dict(t='mcq', q=q, o=list(o), a=a, g=g); d.update(kw); return d
def Q(q, opts, letter, g='', **kw):
    d = M(q, opts.split('|'), 'ABCD'.index(letter), g, **kw)
    if d.get('sq') == 1: d['sq'] = q
    return d
def I(q, a, g='', **kw): d = dict(t='input', q=q, a=a if isinstance(a, list) else [a], g=g); d.update(kw); return d
def TF(q, a, g='', **kw): d = dict(t='tf', q=q, a=a, g=g); d.update(kw); return d
def P(words, a, g, ipas, ms, **kw): return M('', [U(w) for w in words.split()], a, g, p=['/' + x + '/' for x in ipas.split()], m=[x.strip() for x in ms.split(',')], **kw)
def S(q, o, a, g): return M(U(q), o, a, g, keep=1, sq=re.sub(r'[{}<>]', '', q)) # nghe âm trong từ gạch chân: /e/ hay /æ/…
SGK = lambda p, b='': ('SGK', p, b)
SBT = lambda p, b='': ('SBT', p, b)
J = lambda q, w, a, g: I(q + (f' <b class="vb">{w}</b>' if w else ''), a, g, wide=True)
def N(q, o, a, g): return M(q, o, a, g, keep=1) # tìm lỗi sai: giữ thứ tự gạch chân
W = lambda q, a, g='', lead='', **kw: I(q, a, g, wide=True, **({'lead': lead} if lead else {}), **kw) # viết cả câu
