// Noorliummi Island: the lessons of noorliummi.io (the Prophet's biography and the other series),
// played by the island itself so they keep going after Settings is closed. The list and the
// controls are in Settings › Noor Li Ummi (prefs/lessons.js), which sends "lesson" commands here;
// this reports back what is playing once a second. The place reached in each lesson is remembered.
(() => {
  if (!bridge.onLesson || !bridge.lessonState) return;
  const POS_KEY = 'noorliummi.lessons.pos';
  const audio = new Audio();
  audio.preload = 'none';
  let queue = [];
  let at = -1;
  let seekTo = 0;

  const cur = () => queue[at] || null;
  const places = () => {
    try { return JSON.parse(localStorage.getItem(POS_KEY) || '{}') || {}; } catch { return {}; }
  };
  function remember() {
    const c = cur();
    if (!c || !audio.currentTime) return;
    try {
      const m = places();
      m[c.key] = Math.floor(audio.currentTime);
      localStorage.setItem(POS_KEY, JSON.stringify(m));
    } catch {}
  }
  function report(extra) {
    const c = cur();
    bridge.lessonState({
      key: c ? c.key : null, title: c ? c.title : '', playing: !!c && !audio.paused,
      pos: audio.currentTime || 0, dur: Number.isFinite(audio.duration) ? audio.duration : 0, ...(extra || {}),
    });
  }
  function start(i) {
    at = i;
    const c = cur();
    if (!c) return stop();
    seekTo = places()[c.key] || 0;
    window.dispatchEvent(new Event('noor-lesson-start'));
    audio.src = c.url;
    audio.play().catch(() => report({ error: true }));
    report();
  }
  function stop() {
    remember();
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    queue = [];
    at = -1;
    report();
    if (typeof paint === 'function') paint();
  }

  audio.addEventListener('loadedmetadata', () => {
    // back to where it was left, unless that is the very end
    if (seekTo > 5 && seekTo < audio.duration - 20) audio.currentTime = seekTo;
    seekTo = 0;
  });
  audio.addEventListener('ended', () => {
    const c = cur();
    if (c) {
      try {
        const m = places();
        delete m[c.key];
        localStorage.setItem(POS_KEY, JSON.stringify(m));
      } catch {}
    }
    if (at + 1 < queue.length) start(at + 1);
    else stop();
  });
  audio.addEventListener('error', () => { if (cur()) report({ error: true }); });
  audio.addEventListener('pause', () => { remember(); report(); });
  audio.addEventListener('play', () => report());
  setInterval(() => {
    if (cur() && !audio.paused) {
      remember();
      report();
    }
  }, 1000);

  // the radio started: the lesson waits
  window.addEventListener('noor-radio-start', () => { if (cur() && !audio.paused) audio.pause(); });

  // the island's own button: straight to the lessons list
  const open = document.getElementById('open-lessons');
  if (open && bridge.openLessons) open.addEventListener('click', () => bridge.openLessons());
  audio.addEventListener('play', () => open && open.classList.add('playing'));
  audio.addEventListener('pause', () => open && open.classList.remove('playing'));

  function skip(by) {
    const d = Number.isFinite(audio.duration) ? audio.duration : Infinity;
    audio.currentTime = Math.min(Math.max(0, (audio.currentTime || 0) + by), Math.max(0, d - 1));
    report();
  }
  // the next or the previous lesson of the series; "previous" a few seconds in: this one again
  function step(dir) {
    if (dir < 0 && audio.currentTime > 8) { audio.currentTime = 0; report(); return; }
    const i = at + dir;
    if (i < 0 || i >= queue.length) return;
    remember();
    start(i);
  }

  // Noorliummi Island: the lesson on the island itself, in the Music view when nothing else plays
  const media = document.getElementById('v-media');
  const card = document.createElement('div');
  card.className = 'lesson-now';
  card.dir = 'rtl';
  card.lang = 'ar';
  const ICON = (d, cls = '') => `<svg class="s ${cls}" viewBox="0 0 24 24">${d}</svg>`;
  card.innerHTML = `
    <button class="ln-art" data-l="open" title="كل الدروس">${ICON('<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>')}</button>
    <div class="ln-body">
      <div class="ln-title" dir="auto"></div>
      <div class="ln-sub">دروس نور لأمي</div>
      <div class="ln-bar" dir="ltr"><span class="ln-pos">0:00</span><input type="range" class="ln-seek" min="0" max="1" value="0" aria-label="موضع الدرس"><span class="ln-dur">0:00</span></div>
      <div class="ln-btns" dir="ltr">
        <button data-l="prev" title="الدرس السابق">${ICON('<path d="M6 5v14M19 5 9 12l10 7V5Z"/>')}</button>
        <button data-l="back" title="رجوع 15 ثانية">${ICON('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')}<small>15</small></button>
        <button data-l="toggle" class="main" title="تشغيل / إيقاف">${ICON('<path d="M7 4v16l13-8L7 4Z"/>', 'i-lplay')}${ICON('<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>', 'i-lpause')}</button>
        <button data-l="fwd" title="تقديم 30 ثانية">${ICON('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>')}<small>30</small></button>
        <button data-l="next" title="الدرس التالي">${ICON('<path d="M18 5v14M5 5l10 7-10 7V5Z"/>')}</button>
        <button data-l="stop" class="stop" title="إنهاء الدرس">${ICON('<path d="M6 6h12v12H6z"/>')}</button>
      </div>
    </div>`;
  if (media) media.append(card);
  const seekEl = card.querySelector('.ln-seek');
  let dragging = false;
  const clockOf = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), p = (n) => String(n).padStart(2, '0');
    return h ? `${h}:${p(m)}:${p(s % 60)}` : `${m}:${p(s % 60)}`;
  };
  function paint() {
    const c = cur();
    if (media) media.classList.toggle('has-lesson', !!c);
    if (!c) return;
    card.classList.toggle('playing', !audio.paused);
    card.querySelector('.ln-title').textContent = c.title;
    const d = Number.isFinite(audio.duration) ? audio.duration : 0;
    if (!dragging) {
      seekEl.max = String(Math.max(1, Math.floor(d)));
      seekEl.value = String(Math.floor(audio.currentTime || 0));
      card.querySelector('.ln-pos').textContent = clockOf(audio.currentTime);
    }
    card.querySelector('.ln-dur').textContent = d ? clockOf(d) : '--:--';
  }
  card.addEventListener('click', (e) => {
    const b = e.target.closest('[data-l]');
    if (!b) return;
    e.stopPropagation();
    const a = b.dataset.l;
    if (a === 'open') { if (bridge.openLessons) bridge.openLessons(); }
    else if (a === 'toggle') { if (audio.paused) audio.play().catch(() => report({ error: true })); else audio.pause(); }
    else if (a === 'back') skip(-15);
    else if (a === 'fwd') skip(30);
    else if (a === 'next') step(1);
    else if (a === 'prev') step(-1);
    else if (a === 'stop') stop();
    paint();
  });
  seekEl.addEventListener('input', () => { dragging = true; card.querySelector('.ln-pos').textContent = clockOf(Number(seekEl.value)); });
  seekEl.addEventListener('change', () => { dragging = false; audio.currentTime = Number(seekEl.value) || 0; report(); paint(); });
  for (const ev of ['play', 'pause', 'timeupdate', 'loadedmetadata', 'emptied']) audio.addEventListener(ev, paint);

  bridge.onLesson((c) => {
    if (!c || typeof c !== 'object') return;
    if (c.cmd === 'play' && Array.isArray(c.queue) && c.queue.length) {
      remember();
      queue = c.queue.filter((q) => q && typeof q.url === 'string' && typeof q.key === 'string');
      start(Math.min(Math.max(0, c.index | 0), queue.length - 1));
    } else if (c.cmd === 'pause') audio.pause();
    else if (c.cmd === 'resume' && cur()) audio.play().catch(() => report({ error: true }));
    else if (c.cmd === 'stop') stop();
    else if (c.cmd === 'seek' && cur() && Number.isFinite(c.pos)) { audio.currentTime = Math.max(0, c.pos); report(); }
    else if (c.cmd === 'skip' && cur() && Number.isFinite(c.by)) skip(c.by);
    else if (c.cmd === 'next' && cur()) step(1);
    else if (c.cmd === 'prev' && cur()) step(-1);
    else if (c.cmd === 'get') report();
  });
})();
