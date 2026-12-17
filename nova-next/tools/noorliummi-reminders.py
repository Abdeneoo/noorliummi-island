"""Noorliummi Island: writes the reminder cards' texts (views/reminders-data.js) from the data of
noorliummi.io, word for word. The Qur'an lines of the file (Quran.com, KFGQPC Hafs script) are kept
as they are; every dhikr, du'a and hadith comes from the site's own sources:
  dhikr   Hisn al-Muslim (apps/web/src/generated/adhkar), with the chapter and the book's reference
  dua     "Ad-Du'a min al-Kitab wa as-Sunnah" by Sa'id al-Qahtani (generated/duas/qahtani.json),
          the du'as from the Sunnah, with the book's footnote
  hadith  the Forty of al-Nawawi and the Forty Qudsi hadiths (generated/hadith), the ones that
          carry their narrator and source and fit a card
    python nova-next/tools/noorliummi-reminders.py <path to the noorliummi repository>
"""
import glob, json, re, sys
from pathlib import Path

SITE = Path(sys.argv[1]) / 'apps/web/src/generated'
OUT = Path(__file__).resolve().parents[2] / 'views' / 'reminders-data.js'
AR = '٠١٢٣٤٥٦٧٨٩'
num = lambda n: ''.join(AR[int(c)] for c in str(n))
bare = lambda t: re.sub('[ً-ٰٟۖ-ۭـ]', '', t)
load = lambda p: json.loads(Path(p).read_text(encoding='utf-8'))
js = lambda s: json.dumps(s, ensure_ascii=False)
line = lambda kind, text, ref: f'  {{ kind: {js(kind)}, text: {js(text)}, ref: {js(ref)} }},'
one = lambda t: re.sub(r'\s*<br\s*/?>\s*', ' ', t).strip()
# the site wrote a hadith's line breaks as <br> until 2026-12-16 and as a newline since: either is one space here
one_h = lambda t: re.sub(r'\s*(?:<br\s*/?>|\n)\s*', ' ', t).strip()

dhikr = []
for f in sorted(glob.glob(str(SITE / 'adhkar' / '*.json')), key=lambda p: int(Path(p).stem) if Path(p).stem.isdigit() else -1):
    d = load(f)
    if not isinstance(d, dict):
        continue
    for it in d['items']:
        t = one(it['t'])
        if len(bare(t)) <= 110 and it.get('r') and '<' not in t:
            ref = f"{bare(d['title'])} · {it['r']}"
            dhikr.append(line('dhikr', t, ref if len(ref) <= 58 else it['r'] if len(it['r']) <= 58 else f"{bare(d['title'])} · حصن المسلم"))

dua = []
for x in load(SITE / 'duas' / 'qahtani.json')['duas']:
    m = re.fullmatch(r'\(\((.*)\)\)\[(\d+)\]\.?', x['text'].strip(), re.S)
    if x['kind'] != 'sunnah' or not m or len(x['notes']) != 1 or len(bare(m.group(1))) > 200:
        continue
    note = re.sub(r'^\[\d+\]\s*', '', x['notes'][0]).strip()
    dua.append(line('dua', m.group(1).strip(), note if len(note) <= 58 else 'الدعاء من الكتاب والسنة'))

hadith = []
for x in load(SITE / 'hadith' / 'nawawi.json'):
    t = one_h(x['t'])
    if len(bare(t)) <= 240 and '<' not in t:
        hadith.append(line('hadith', t, f"الأربعون النووية · الحديث {num(x['n'])}"))
for x in load(SITE / 'hadith' / 'qudsi' / '1.json'):
    t = one_h(x['t'])
    if len(bare(t)) <= 240 and 'رواه' in t and '<' not in t:
        hadith.append(line('hadith', t, f"الأحاديث القدسية · الحديث {num(x['n'])}"))

old = OUT.read_text(encoding='utf-8').split('\n')
quran = [l for l in old if re.match(r"\s*\{ kind: ", l) and ("kind: 'ayah'" in l or 'quran: true' in l)]
head = """// Reminder texts. kind: ayah (Qur'an, with surah and verse), dhikr, dua, hadith.
// Qur'an text is the King Fahd Complex (KFGQPC) Hafs 'an 'Asim script, taken word by word from
// the Quran.com API (text_qpc_hafs); quran: true marks Qur'anic du'as and dhikr.
// Noorliummi Island: everything else is written by nova-next/tools/noorliummi-reminders.py from
// the data of noorliummi.io, word for word: Hisn al-Muslim (dhikr), al-Qahtani's "Ad-Du'a min
// al-Kitab wa as-Sunnah" (du'a), the Forty of al-Nawawi and the Forty Qudsi hadiths (hadith).
const REMINDERS = ["""
parts = [head, '  // ---- القرآن ----', *quran, '  // ---- أذكار (حصن المسلم) ----', *dhikr, '  // ---- أدعية (الدعاء من الكتاب والسنة) ----', *dua, '  // ---- أحاديث ----', *hadith, '];', '']
OUT.write_text('\n'.join(parts), encoding='utf-8', newline='\n')
print('quran', len(quran), 'dhikr', len(dhikr), 'dua', len(dua), 'hadith', len(hadith))
