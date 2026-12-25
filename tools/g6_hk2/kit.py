# -*- coding: utf-8 -*-
# Hàm viết câu hỏi dùng chung cho các unit lớp 6 tập 2
import re
U = lambda s: re.sub(r'<([A-Za-z]{2,3})>', r'<u>\1</u>', s)
def M(q, o, a, g='', **kw): d = dict(t='mcq', q=q, o=list(o), a=a, g=g); d.update(kw); return d
def Q(q, opts, letter, g='', **kw):
    d = M(q, opts.split('|'), 'ABCD'.index(letter), g, **kw)
    if d.get('sq') == 1: d['sq'] = q
    return d
def I(q, a, g='', **kw): d = dict(t='input', q=q, a=a if isinstance(a, list) else [a], g=g); d.update(kw); return d
def TF(q, a, g='', **kw): d = dict(t='tf', q=q, a=a, g=g); d.update(kw); return d
def P(words, a, g, ipas, ms, **kw): return M('', [U(w) for w in words.split()], a, g, p=['/' + x + '/' for x in ipas.split()], m=[x.strip() for x in ms.split(',')], **kw)
