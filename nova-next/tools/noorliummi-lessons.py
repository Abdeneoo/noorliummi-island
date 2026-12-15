"""Noorliummi Island: writes the lessons list of Settings › Noor Li Ummi
(nova-next/pages/prefs/lessons-data.js) from noorliummi.io's series (apps/web/src/data/
video-series.json): the episodes that have an audio file on the lecturer's own podcast feed.
    python nova-next/tools/noorliummi-lessons.py <path to the noorliummi repository>
"""
import json, sys
from pathlib import Path

d = json.loads((Path(sys.argv[1]) / 'apps/web/src/data/video-series.json').read_text(encoding='utf-8'))
PREFIX = 'https://api.spreaker.com/download/episode/'
series = []
for s in d['series']:
    eps = [{'t': e['audio'].get('t') or e['t'], 'u': e['audio']['u'], 's': e['audio'].get('s', 0)} for e in s['eps'] if e.get('audio') and e['audio'].get('u', '').startswith(PREFIX)]
    if eps:
        series.append({'slug': s['slug'], 'title': s['title'], 'eps': eps})
out = {'lecturer': d['lecturer'], 'feed': d.get('audio', {}).get('feed', ''), 'series': series}
p = Path(__file__).resolve().parents[1] / 'pages' / 'prefs' / 'lessons-data.js'
p.write_text("// Noorliummi Island: written by nova-next/tools/noorliummi-lessons.py from noorliummi.io's series.\n// Each lesson is played from the lecturer's own podcast host, as it is.\nconst LESSONS = " + json.dumps(out, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8', newline='\n')
print([(s['slug'], len(s['eps'])) for s in series])
