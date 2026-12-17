// Noorliummi Island: Settings, Radio and Lessons follow «نور لأمي الفاتح» (noor-light) when it is the chosen theme;
// with any other theme these windows keep their own dark look, exactly as before (light-windows.css).
(() => {
  const set = (t) => {
    if (t === 'noor-light') document.body.dataset.theme = 'noor-light';
    else delete document.body.dataset.theme;
  };
  if (window.prefs && window.prefs.features) {
    window.prefs.features().then((f) => set(f && f.theme)).catch(() => {});
    if (window.prefs.onFeatures) window.prefs.onFeatures((f) => set(f && f.theme));
    return;
  }
  const api = window.radio || window.lessons;
  if (api && api.theme) {
    api.theme().then(set).catch(() => {});
    if (api.onTheme) api.onTheme(set);
  }
})();
