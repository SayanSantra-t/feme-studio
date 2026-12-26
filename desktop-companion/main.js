const { app, BrowserWindow, ipcMain, Menu, screen, powerSaveBlocker } = require('electron');
const path = require('path');

// Prevent Chromium / Windows from throttling background audio or timers
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');

let win = null;
let cursorTimer = null;
let psbId = null;
let currentSize = { w: 340, h: 460 };

function snapToTaskbarCorner() {
  if (!win || win.isDestroyed()) return;
  const wa = screen.getPrimaryDisplay().workArea;
  const x = Math.round(wa.x + wa.width - currentSize.w - 6);
  const y = Math.round(wa.y + wa.height - currentSize.h + 10);
  win.setBounds({ x, y, width: currentSize.w, height: currentSize.h });
}

function setMascotSize(w, h) {
  if (!win || win.isDestroyed()) return;
  const oldBounds = win.getBounds();
  const bottomY = oldBounds.y + oldBounds.height;
  const rightX = oldBounds.x + oldBounds.width;
  currentSize = { w, h };
  win.setBounds({
    x: Math.max(0, rightX - w),
    y: Math.max(0, bottomY - h),
    width: w,
    height: h
  });
}

function createWindow() {
  psbId = powerSaveBlocker.start('prevent-app-suspension');

  const wa = screen.getPrimaryDisplay().workArea;
  const initX = Math.round(wa.x + wa.width - currentSize.w - 6);
  const initY = Math.round(wa.y + wa.height - currentSize.h + 10);

  win = new BrowserWindow({
    x: initX,
    y: initY,
    width: currentSize.w,
    height: currentSize.h,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    hasShadow: false,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  win.setAlwaysOnTop(true, 'screen-saver');
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  win.loadFile(path.join(__dirname, 'studio.html'), { query: { desktop: '1' } });

  // Global mouse tracking across the ENTIRE Windows desktop at ~33Hz!
  cursorTimer = setInterval(() => {
    if (!win || win.isDestroyed()) return;
    try {
      const pt = screen.getCursorScreenPoint();
      const b = win.getBounds();
      const cx = b.x + b.width * 0.5;
      const cy = b.y + b.height * 0.34;
      const nx = Math.max(-1.25, Math.min(1.25, (pt.x - cx) / 480));
      const ny = Math.max(-1.25, Math.min(1.25, (pt.y - cy) / 380));
      win.webContents.send('global-cursor', { nx, ny, screenX: pt.x, screenY: pt.y });
    } catch (e) {}
  }, 30);

  win.on('closed', () => {
    if (cursorTimer) clearInterval(cursorTimer);
    if (psbId !== null && powerSaveBlocker.isStarted(psbId)) powerSaveBlocker.stop(psbId);
    win = null;
  });
}

ipcMain.on('set-ignore-mouse', (_e, ignore) => {
  if (!win || win.isDestroyed()) return;
  if (ignore) {
    win.setIgnoreMouseEvents(true, { forward: true });
  } else {
    win.setIgnoreMouseEvents(false);
  }
});

ipcMain.on('move-window-by', (_e, { dx, dy }) => {
  if (!win || win.isDestroyed()) return;
  const b = win.getBounds();
  win.setBounds({ x: Math.round(b.x + dx), y: Math.round(b.y + dy), width: b.width, height: b.height });
});

ipcMain.on('open-context-menu', (_e, st) => {
  if (!win || win.isDestroyed()) return;
  const exprs = [
    ['neutral', 'Neutral'], ['happy', 'Happy'], ['smug', 'Smug'], ['shy', 'Shy'],
    ['wink', 'Wink'], ['surprised', 'Surprised'], ['starry', 'Starry'],
    ['amused', 'Amused'], ['angry', 'Angry'], ['sleepy', 'Sleepy']
  ];
  const curInterval = st.autoIntervalSec || 30;
  const intervals = [
    [15, 'Fast (15 sec)'],
    [30, 'Normal (30 sec)'],
    [60, 'Relaxed (1 min)'],
    [120, 'Rare (2 min)'],
    [300, 'Very Rare (5 min)']
  ];
  const menu = Menu.buildFromTemplate([
    { label: '🎲 Random Voice Line', click: () => win.webContents.send('menu-action', { type: 'random-voice' }) },
    {
      label: 'Expressions',
      submenu: exprs.map(([id, label]) => ({
        label,
        click: () => win.webContents.send('menu-action', { type: 'set-expr', expr: id })
      }))
    },
    { type: 'separator' },
    {
      label: `Character: ${st.activeChar === 'femesoul' ? 'Feme Soul' : 'Aiko'} (Switch)`,
      click: () => win.webContents.send('menu-action', { type: 'switch-char' })
    },
    {
      label: st.voiceEnabled ? '🔊 Voice Sound: ON' : '🔇 Voice Sound: OFF',
      click: () => win.webContents.send('menu-action', { type: 'toggle-voice' })
    },
    {
      label: st.autoLife ? '♥ Auto-Life (Moods & Sleepy): ON' : '♥ Auto-Life: OFF',
      click: () => win.webContents.send('menu-action', { type: 'toggle-autolife' })
    },
    {
      label: `⏱ Auto-Reply Interval (${curInterval >= 60 ? (curInterval/60) + 'm' : curInterval + 's'})`,
      submenu: intervals.map(([sec, label]) => ({
        label,
        type: 'radio',
        checked: curInterval === sec,
        click: () => win.webContents.send('menu-action', { type: 'set-interval', sec })
      }))
    },
    { type: 'separator' },
    {
      label: 'Size',
      submenu: [
        { label: 'Small (260×360)', click: () => setMascotSize(260, 360) },
        { label: 'Medium (340×460)', click: () => setMascotSize(340, 460) },
        { label: 'Large (430×580)', click: () => setMascotSize(430, 580) }
      ]
    },
    { label: '↘ Snap to Taskbar Corner', click: () => snapToTaskbarCorner() },
    { type: 'separator' },
    { label: '✕ Quit Companion', click: () => app.quit() }
  ]);
  menu.popup({ window: win });
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
