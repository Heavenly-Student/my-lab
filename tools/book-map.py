#!/usr/bin/env python3
"""Builds book/book-map.json (every tap area in the textbook) from the PDF's own links.
Usage:  python3 tools/book-map.py        Needs: pip install pypdf pdfplumber
Run it again whenever book/LabPrep_Textbook.pdf is replaced."""
import json, os, re, sys, unicodedata
from pypdf import PdfReader
import pdfplumber

def main(root):
    pdf = os.path.join(root, 'book', 'LabPrep_Textbook.pdf')
    r = PdfReader(pdf)
    SHIFT = 0.036   # the printer's link targets sit above the real text; headings are located exactly further down
    H, W = float(r.pages[0].mediabox.height), float(r.pages[0].mediabox.width)
    dest = {}
    for k, d in r.named_destinations.items():
        top = d.top
        y = 0.0 if top is None else max(0.0, min(0.92, 1 - float(top) / H + SHIFT))
        dest[k.lstrip('/')] = (r.get_destination_page_number(d) + 1, y)
    off = dest['ch1'][0] - 1
    chs = [dest['ch%d' % i][0] for i in range(1, 99) if 'ch%d' % i in dest]
    chapter = lambda p: max([i for i, s in enumerate(chs) if p >= s], default=-1) + 1

    links = {}
    for p, page in enumerate(r.pages, 1):
        for a in page.get('/Annots') or []:
            a = a.get_object()
            if a.get('/Subtype') != '/Link' or '/Dest' not in a: continue
            x0, y0, x1, y1 = map(float, a['/Rect'])
            if 1 - y1 / H > 0.924: continue   # stray copy the PDF leaves in the bottom margin when a line moves to the next page
            links.setdefault(p, []).append((x0 / W, 1 - y1 / H, x1 / W, 1 - y0 / H, str(a['/Dest']).lstrip('/')))

    # where each title is listed: in the Detailed Contents, and in its chapter's "In This Chapter"
    detail, listed, listpages = {}, {}, set()
    for p in range(4, off + 1):
        for l in links.get(p, []):
            detail.setdefault(l[4], (p, l[1]))
    for c, start in enumerate(chs, 1):
        ids = {i for i in detail if i != 'ch%d' % c and chapter(dest[i][0]) == c}
        p = start
        while p < start + 8 and ids - set(listed):
            hit = [l for l in links.get(p, []) if l[4] in ids and l[4] not in listed and dest[l[4]][0] >= p]
            for l in hit: listed.setdefault(l[4], (p, l[1]))
            if hit: listpages.add(p)
            p += 1

    out, pending, real = {}, [], {}
    def add(p, box, to, test=None, kind=''):
        row = [round(v, 4) for v in box] + [to[0], round(to[1], 4)]
        if test or kind: row += [test or '', kind]
        out.setdefault(p, []).append(row)

    # 1. every link already in the PDF; on contents pages the whole line is tappable
    for p, ls in links.items():
        full = p <= off or p in listpages
        for x0, y0, x1, y1, d in ls:
            if d not in dest: continue
            if full: x1 = max(x1, 0.895)
            to = (dest[d][0], 0.0 if re.fullmatch(r'ch\d+', d) else dest[d][1])
            add(p, (x0, y0, x1, y1), to, kind='c' if full else '')
            pending.append((p, len(out[p]) - 1, d))

    # 2. titles
    norm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFKC', s).lower())
    problems = []
    with pdfplumber.open(pdf) as doc:
        cache = {}
        def lines(p):
            if p not in cache:
                pg = doc.pages[p - 1]
                cache[p] = pg.extract_text_lines(return_chars=True)
                pg.flush_cache()
            return cache[p]
        size = lambda ln: max(c['size'] for c in ln['chars'])
        box = lambda ls: ((min(l['x0'] for l in ls) - 4) / W, (min(l['top'] for l in ls) - 3) / H,
                          (max(l['x1'] for l in ls) + 4) / W, (max(l['bottom'] for l in ls) + 3) / H)
        # every numbered or "Answers to" heading in the book, found in the page text itself
        key = lambda t: (re.match(r'\s*(\d+(?:\.\d+)+)\s', t) or [None, None])[1] or (norm(t) if t.startswith('Answers to') else None)
        found = {}
        for p in range(off + 1, len(r.pages) + 1):
            ls = lines(p)
            for k, l in enumerate(ls):
                if size(l) >= 11.6 and key(l['text']): found.setdefault(key(l['text']), (p, k))
            cache.pop(p, None)
        label = {}
        with_text = {}
        for i, (dp, dy) in detail.items():
            if dp not in with_text: with_text[dp] = lines(dp)
            near = [l for l in with_text[dp] if abs(l['top'] / H - dy) < .006]
            label[i] = near[0]['text'] if near else ''
        for i in detail:
            c = chapter(dest[i][0])
            if re.fullmatch(r'ch\d+', i):
                head = []
                firstlink = min([l[1] for l in links.get(dest[i][0], []) if l[4] != i] or [.4]) * H
                for l in lines(dest[i][0]):
                    if norm(l['text']).startswith('inthischapter') or l['top'] > H * .4 or l['bottom'] > firstlink - 1: break
                    if size(l) >= 9: head.append(l)
                if head: add(dest[i][0], box(head), detail[i], kind='t')
                else: problems.append((i, dest[i][0], 'no chapter title'))
                continue
            k = key(re.sub(r'[\s.]+\d{1,3}$', '', label[i]) if label[i].startswith('Answers') else label[i])
            if k not in found: problems.append((i, 'heading not found', label[i])); continue
            p, n = found[k]
            ls = lines(p)
            head = [ls[n]]
            for l in ls[n + 1:]:
                if abs(size(l) - size(head[0])) < .3 and l['top'] - head[-1]['bottom'] < size(l) * .9 and not re.match(r'\d+\.\d+', l['text']): head.append(l)
                else: break
            real[i] = (p, (head[0]['top'] - 4) / H)
            if i not in listed: problems.append((i, p, 'not in chapter list')); continue
            add(p, box(head), listed[i], test=i[2:] if i.startswith('t-') else None, kind='t')
        # 3. running header goes to the Contents page
        for p in range(off + 1, len(r.pages) + 1):
            if p in chs: continue
            pg = doc.pages[p - 1]
            top = pg.crop((0, 0, W, 50)).extract_text_lines(return_chars=True)
            if top: add(p, box(top[:1]), (2, 0.0), kind='h')
            pg.flush_cache()

    # point every link at the heading's printed position where we know it
    for p, k, d in pending:
        if d in real: out[p][k][4], out[p][k][5] = real[d][0], round(real[d][1], 4)
    data = {'total': len(r.pages), 'off': off, 'chapters': chs, 'detail': [detail['ch%d' % c][0] for c in range(1, len(chs) + 1)], 'pages': out}
    json.dump(data, open(os.path.join(root, 'book', 'book-map.json'), 'w'), separators=(',', ':'))
    kinds = [x for v in out.values() for x in v]
    print('pages', data['total'], 'chapters', chs)
    print('tap areas', len(kinds), 'titles', sum(len(x) > 6 and x[7] == 't' for x in kinds), 'test titles', sum(len(x) > 6 and x[6] != '' for x in kinds))
    print('problems', problems[:20], len(problems))

main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
