// Noorliummi Island: Settings › Noor Li Ummi › Lessons. The series of noorliummi.io with their
// lessons; a click plays one on the island (views/lessons.js), which goes on to the next lesson by
// itself and keeps playing after this window is closed. Titles are the lecturer's own.
(() => {
  const api = window.prefs;
  const box = document.getElementById('lessons');
  if (!box || !api.lessonCmd || typeof LESSONS === 'undefined') return;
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

  const pick = box.querySelector('.ls-series');
  const list = box.querySelector('.ls-list');
  const now = box.querySelector('.ls-now');
  const title = box.querySelector('.ls-title');
  const time = box.querySelector('.ls-time');
  const bar = box.querySelector('.ls-bar');
  const toggle = box.querySelector('.ls-toggle');
  const stopBtn = box.querySelector('.ls-stop');
  let st = { key: null, playing: false, pos: 0, dur: 0 };
  let dragging = false;

  LESSONS.series.forEach((s, i) => {
    const o = el('option', '', `${s.title} (${s.eps.length})`);
    o.value = String(i);
    pick.append(o);
  });
  box.querySelector('.ls-by').textContent = `${LESSONS.lecturer}`;

  const keyOf = (s, i) => `${s.slug}:${i}`;
  function draw() {
    const s = LESSONS.series[Number(pick.value) || 0];
    list.textContent = '';
    s.eps.forEach((e, i) => {
      const b = el('button', `ls-ep${st.key === keyOf(s, i) ? ' on' : ''}`);
      b.append(el('span', 'ls-n', String(i + 1)), el('span', 'ls-t', e.t), el('span', 'ls-d', e.s ? clock(e.s) : ''));
      b.addEventListener('click', () => {
        api.lessonCmd({ cmd: 'play', index: i, queue: s.eps.map((x, n) => ({ key: keyOf(s, n), title: x.t, url: x.u })) });
      });
      list.append(b);
    });
  }
  function show(v) {
    if (!v || typeof v !== 'object') return;
    const changed = v.key !== st.key;
    st = v;
    now.hidden = !st.key;
    title.textContent = st.error ? "Couldn't play the lesson. Check the connection" : st.title || '';
    toggle.textContent = st.playing ? 'Pause' : 'Play';
    if (!dragging) {
      bar.max = String(Math.max(1, Math.floor(st.dur || 0)));
      bar.value = String(Math.floor(st.pos || 0));
    }
    time.textContent = st.dur ? `${clock(st.pos)} / ${clock(st.dur)}` : clock(st.pos);
    if (changed) draw();
  }

  pick.addEventListener('change', draw);
  toggle.addEventListener('click', () => api.lessonCmd({ cmd: st.playing ? 'pause' : 'resume' }));
  stopBtn.addEventListener('click', () => api.lessonCmd({ cmd: 'stop' }));
  bar.addEventListener('input', () => { dragging = true; });
  bar.addEventListener('change', () => { dragging = false; api.lessonCmd({ cmd: 'seek', pos: Number(bar.value) || 0 }); });
  api.onLessonState(show);
  draw();
  api.lessonGet().then(show).catch(() => {});
})();
