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
    else if (c.cmd === 'get') report();
  });
})();
