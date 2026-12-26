const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopCompanion', {
  setIgnoreMouse: (ignore) => ipcRenderer.send('set-ignore-mouse', ignore),
  moveWindowBy: (dx, dy) => ipcRenderer.send('move-window-by', { dx, dy }),
  openContextMenu: (state) => ipcRenderer.send('open-context-menu', state),
  onGlobalCursor: (cb) => ipcRenderer.on('global-cursor', (_e, pt) => cb(pt)),
  onMenuAction: (cb) => ipcRenderer.on('menu-action', (_e, action) => cb(action))
});
