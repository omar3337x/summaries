#!/usr/bin/env python3
"""يبني data.js من فهرسين موجودين على GitHub Pages.

الاستخدام:
    python3 build.py                 # يجيب الفهرسين من النت
    python3 build.py ch.html od.html # أو من ملفين عندك

كل مرة ترفع ملخص جديد، غيّر حالته في فهرس الريبو بتاعه، وشغّل السكربت ده،
وارفع data.js. مفيش كتابة بإيد في الفهرس.
"""
import sys, re, json, html, urllib.request

CH_URL = 'https://omar3337x.github.io/mahmoud-abdulwahhab-summaries/'
OD_URL = 'https://omar3337x.github.io/odoo-v20-summaries/'

def load(src):
    if src.startswith('http'):
        with urllib.request.urlopen(src, timeout=30) as r:
            return r.read().decode('utf-8')
    return open(src, encoding='utf-8').read()

def parse(text, base):
    rows = re.findall(r'<li class="row[^"]*">(.*?)</li>', text, re.S)
    out = []
    for r in rows:
        n = re.search(r'<span class="n">(\d+)</span>', r).group(1)
        t = re.search(r'<p class="t">(.*?)</p>', r, re.S).group(1)
        href = re.search(r'href="([^"]+)"', t)
        title = html.unescape(re.sub(r'<[^>]+>', '', t)).strip()
        metas = re.findall(r'<span>([^<]*)</span>', r)
        ready = 'badge ready' in r
        url = (base + href.group(1)) if (ready and href) else None
        out.append(dict(n=int(n), title=title, url=url, ready=ready,
                        dur=metas[0] if metas else '',
                        extra=metas[1] if len(metas) > 1 else ''))
    return out

def main():
    ch_src = sys.argv[1] if len(sys.argv) > 1 else CH_URL
    od_src = sys.argv[2] if len(sys.argv) > 2 else OD_URL
    ch = parse(load(ch_src), CH_URL)
    od = parse(load(od_src), OD_URL)
    data = {'generated': 'auto', 'groups': [
        {'id': 'ch', 'title': 'قناة محمود عبد الوهاب',
         'note': 'IT من الصفر — Roadmap 1 لـ 7، وبعدهم Episodes',
         'total': len(ch), 'ready': sum(1 for x in ch if x['ready']), 'items': ch},
        {'id': 'odoo', 'title': 'بلاي ليست الأودو V20',
         'note': 'كورس إبراهيم رمضان — 97 فيديو على 6 موديولز',
         'total': len(od), 'ready': sum(1 for x in od if x['ready']), 'items': od},
    ]}
    with open('data.js', 'w', encoding='utf-8') as f:
        f.write('window.SUMMARIES=' + json.dumps(data, ensure_ascii=False) + ';\n')
    print('channel %d (%d ready) · odoo %d (%d ready)' % (
        len(ch), data['groups'][0]['ready'], len(od), data['groups'][1]['ready']))

if __name__ == '__main__':
    main()
