// Noorliummi Island: cards for the day, each once a day at a calm moment, each opening its page on
// noorliummi.io when clicked:
//   morning adhkar   after Fajr (from 15 minutes after it until Dhuhr)          /adhkar/27
//   evening adhkar   after Asr (from 15 minutes after it until an hour after Maghrib) /adhkar/28
//   Friday           Friday, from Dhuhr: Surat al-Kahf                          /quran/18
//   Hijri days       after Maghrib: tomorrow's occasion (Umm al-Qura calendar, with Settings'
//                    Hijri adjustment), or today's when it is a feast
//   daily wird       from 30 minutes after Dhuhr: the Qur'an plan on the site   /wird
// The adhkar on the cards are those of noor-days-data.js, word for word from the site.
(() => {
  if (typeof NOOR_DAYS === 'undefined') return;
  const KEY = 'noorliummi.days';
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  let done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch {}
  if (done.day !== today()) done = { day: today() };
  const mark = (k) => {
    done[k] = 1;
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {}
  };

  function quiet() {
    const f = state.features;
    if (!f.quietHours) return false;
    const d = new Date();
    const m = d.getHours() * 60 + d.getMinutes();
    const from = f.quietFrom ?? 1380;
    const to = f.quietTo ?? 420;
    return from <= to ? m >= from && m < to : m >= from || m < to;
  }
  const calm = () => !(window.cardShowing?.() || window.sceneShowing?.() || focusing() || quiet()
    || !state.visible || lastMode === 'expanded' || state.pinned || state.moving
    || (state.toast && Date.now() < state.toastUntil));

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const MIN = 60000;

  // Hijri day and month (Umm al-Qura) of a date, moved by Settings' adjustment
  function hijri(date) {
    const d = new Date(date);
    d.setDate(d.getDate() + (Number(state.features.hijriAdjust) || 0));
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric' })
        .formatToParts(d).map((x) => [x.type, Number(x.value)]));
      return { day: p.day, month: p.month };
    } catch {
      return null;
    }
  }
  // tomorrow's occasion, said the evening before; a feast is said on its day
  function occasion(now) {
    const t = new Date(now);
    t.setDate(t.getDate() + 1);
    const h = hijri(t);
    const n = hijri(now);
    if (n && n.month === 10 && n.day === 1) return { badge: 'عيد الفطر', text: 'عيد مبارك، تقبّل الله منا ومنكم' };
    if (n && n.month === 12 && n.day === 10) return { badge: 'عيد الأضحى', text: 'عيد مبارك، تقبّل الله منا ومنكم' };
    if (!h) return null;
    const m = h.month;
    const d = h.day;
    if (m === 9 && d === 1) return { badge: 'رمضان', text: 'غدًا أول أيام شهر رمضان المبارك' };
    if (m === 12 && d === 1) return { badge: 'ذو الحجة', text: 'غدًا أول أيام العشر الأوائل من ذي الحجة' };
    if (m === 12 && d === 9) return { badge: 'يوم عرفة', text: 'غدًا يوم عرفة، تذكير بالصيام' };
    if (m === 1 && d === 1) return { badge: 'العام الهجري', text: 'غدًا أول أيام العام الهجري الجديد' };
    if (m === 1 && d === 9) return { badge: 'تاسوعاء', text: 'غدًا يوم تاسوعاء، تذكير بالصيام' };
    if (m === 1 && d === 10) return { badge: 'عاشوراء', text: 'غدًا يوم عاشوراء، تذكير بالصيام' };
    if (d === 13 && m !== 12) return { badge: 'الأيام البيض', text: 'غدًا أول الأيام البيض (١٣ و١٤ و١٥)، تذكير بالصيام' };
    return null;
  }

  function tick() {
    if (!calm()) return;
    if (done.day !== today()) done = { day: today() };
    const t = window.prayerMoments?.();
    if (!t) return;
    const now = new Date();
    const between = (a, b) => a && b && now >= a && now < b;
    const plus = (d, m) => d && new Date(d.getTime() + m * MIN);

    if (feat('remindMorning') && !done.morning && between(plus(t.fajr, 15), t.dhuhr)) {
      mark('morning');
      const it = pick(NOOR_DAYS.morning.items);
      return window.showCard({ kind: 'dhikr', badge: 'أذكار الصباح', text: it.t, ref: it.r, link: `/adhkar/${NOOR_DAYS.morning.id}` });
    }
    if (feat('remindEvening') && !done.evening && between(plus(t.asr, 15), plus(t.maghrib, 60))) {
      mark('evening');
      const it = pick(NOOR_DAYS.evening.items);
      return window.showCard({ kind: 'dhikr', badge: 'أذكار المساء', text: it.t, ref: it.r, link: `/adhkar/${NOOR_DAYS.evening.id}` });
    }
    if (feat('remindFriday') && !done.friday && now.getDay() === 5 && between(t.dhuhr, t.maghrib)) {
      mark('friday');
      return window.showCard({ kind: 'dhikr', badge: 'يوم الجمعة', text: 'تذكير بقراءة سورة الكهف والإكثار من الصلاة على النبي ﷺ', ref: 'سورة الكهف على نور لأمي', link: '/quran/18' });
    }
    if (feat('remindHijri') && !done.hijri && t.maghrib && now >= t.maghrib) {
      mark('hijri');
      const o = occasion(now);
      if (o) return window.showCard({ kind: 'dhikr', badge: o.badge, text: o.text, ref: 'حسب تقويم أم القرى', link: '/calendar' });
    }
    if (feat('remindWird') && !done.wird && between(plus(t.dhuhr, 30), plus(t.isha, 120))) {
      mark('wird');
      return window.showCard({ kind: 'dhikr', badge: 'وِرد القرآن', text: 'وِردك اليومي من القرآن الكريم', ref: 'يكمّل من حيث وقفت على نور لأمي', link: '/wird' });
    }
  }
  setInterval(tick, 30000);
  setTimeout(tick, 20000);
})();
