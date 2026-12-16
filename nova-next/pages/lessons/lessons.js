// Noorliummi Island: the Lessons window. The series of noorliummi.io (prefs/lessons-data.js) on the
// side, the lessons of one in the middle, and the player on top. The island does the playing
// (views/lessons.js), so a lesson goes on after this window is closed; the place reached in each
// lesson is kept by the island, and shown here as "stopped at".
(() => {
  const api = window.lessons;
  if (!api || typeof LESSONS === 'undefined') return;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const clock = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const pad = (n) => String(n).padStart(2, '0');
    return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
  };
  const keyOf = (s, i) => `${s.slug}:${i}`;
  const LAST = 'noorliummi.lessons.series';
  let sel = 0;
  try { sel = Math.min(LESSONS.series.length - 1, Math.max(0, Number(localStorage.getItem(LAST)) || 0)); } catch {}
  let st = { key: null, playing: false, pos: 0, dur: 0 };
  let dragging = false;

  function side() {
    const box = $('#series');
    box.textContent = '';
    LESSONS.series.forEach((s, i) => {
      const a = el('a', i === sel ? 'on' : '');
      a.append(el('span', '', s.title), el('span', 'n', String(s.eps.length)));
      a.addEventListener('click', () => {
        sel = i;
        try { localStorage.setItem(LAST, String(i)); } catch {}
        side();
        list();
      });
      box.append(a);
    });
  }
  function list() {
    const s = LESSONS.series[sel];
    $('#s-title').textContent = s.title;
    $('#s-by').textContent = `${LESSONS.lecturer} · ${s.eps.length} درس`;
    const box = $('#eps');
    box.textContent = '';
    s.eps.forEach((e, i) => {
      const b = el('button', `row ep${st.key === keyOf(s, i) ? ' now' : ''}`);
      b.append(el('span', 'num', String(i + 1)), el('span', 't', e.t));
      b.title = e.t;
      if (e.s) b.append(el('span', 'd', clock(e.s)));
      b.addEventListener('click', () => {
        api.cmd({ cmd: 'play', index: i, queue: s.eps.map((x, n) => ({ key: keyOf(s, n), title: x.t, url: x.u })) });
      });
      box.append(b);
    });
  }
  function show(v) {
    if (!v || typeof v !== 'object') return;
    const changed = v.key !== st.key;
    st = v;
    const p = $('#player');
    p.hidden = !st.key;
    p.classList.toggle('playing', !!st.playing);
    $('#p-title').textContent = st.error ? 'تعذّر تشغيل الدرس. تأكد من الاتصال بالإنترنت' : st.title || '';
    const seek = $('#p-seek');
    if (!dragging) {
      seek.max = String(Math.max(1, Math.floor(st.dur || 0)));
      seek.value = String(Math.floor(st.pos || 0));
    }
    $('#p-pos').textContent = clock(st.pos);
    $('#p-dur').textContent = st.dur ? clock(st.dur) : '--:--';
    if (changed) list();
  }

  $('#p-toggle').addEventListener('click', () => api.cmd({ cmd: st.playing ? 'pause' : 'resume' }));
  $('#p-back').addEventListener('click', () => api.cmd({ cmd: 'skip', by: -15 }));
  $('#p-fwd').addEventListener('click', () => api.cmd({ cmd: 'skip', by: 30 }));
  $('#p-prev').addEventListener('click', () => api.cmd({ cmd: 'prev' }));
  $('#p-next').addEventListener('click', () => api.cmd({ cmd: 'next' }));
  $('#p-stop').addEventListener('click', () => api.cmd({ cmd: 'stop' }));
  const seek = $('#p-seek');
  seek.addEventListener('input', () => { dragging = true; $('#p-pos').textContent = clock(Number(seek.value)); });
  seek.addEventListener('change', () => { dragging = false; api.cmd({ cmd: 'seek', pos: Number(seek.value) || 0 }); });
  $('#site').addEventListener('click', () => api.site());
  document.querySelectorAll('[data-win]').forEach((b) => b.addEventListener('click', () => api.window(b.dataset.win)));
  document.addEventListener('keydown', (e) => {
    if (e.target && e.target.tagName === 'INPUT') return;
    if (e.code === 'Space' && st.key) { e.preventDefault(); api.cmd({ cmd: st.playing ? 'pause' : 'resume' }); }
  });

  api.onState(show);
  side();
  list();
  api.get().then(show).catch(() => {});
})();
