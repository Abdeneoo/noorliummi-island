const { contextBridge, ipcRenderer } = require('electron');

// Noorliummi Island: the Lessons window. The island plays; this window chooses and controls.
contextBridge.exposeInMainWorld('lessons', {
  // {cmd: 'play', index, queue} | 'pause' | 'resume' | 'stop' | {cmd: 'seek', pos} | {cmd: 'skip', by} | 'next' | 'prev'
  cmd: (c) => ipcRenderer.send('lesson-cmd', c),
  get: () => ipcRenderer.invoke('lesson-get'),
  onState: (cb) => ipcRenderer.on('lesson-state', (_e, v) => cb(v)),
  window: (action) => ipcRenderer.send('lessons-window', action),
  site: () => ipcRenderer.send('lessons-site'),
  // the chosen theme's id, so this window can follow «نور لأمي الفاتح»
  theme: () => ipcRenderer.invoke('theme-get'),
});
