// Relational Schema Drawer desktop shell: one window around web/index.html.
const {app, BrowserWindow, Menu, shell} = require('electron');
const path = require('path');

const smoke = process.argv.includes('--smoke');
if (!smoke && !app.requestSingleInstanceLock()) app.quit();

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 360, minHeight: 480,
    title: 'Relational Schema Drawer',
    backgroundColor: '#16110a',
    show: !smoke,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: {contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false}
  });

  // Keep the app on its own page; open web links in the system browser.
  win.webContents.setWindowOpenHandler(({url}) => {
    if (/^https:\/\//.test(url)) shell.openExternal(url);
    return {action: 'deny'};
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url !== win.webContents.getURL()) {
      e.preventDefault();
      if (/^https:\/\//.test(url)) shell.openExternal(url);
    }
  });

  win.loadFile(path.join(__dirname, '..', 'web', 'index.html'));

  if (smoke) {
    const errors = [];
    win.webContents.on('console-message', (e) => { if (e.level === 'error' && !/ResizeObserver loop/.test(e.message)) errors.push(e.message); });
    win.webContents.on('did-finish-load', () => setTimeout(async () => {
      const r = await win.webContents.executeJavaScript(
        "({title: document.title, tables: document.querySelectorAll('#content .tb').length, schema: document.getElementById('schema').innerText.split('\\n')[0], exportEnabled: !document.querySelector('[data-dl]').disabled})");
      console.log('SMOKE', JSON.stringify(r), 'errors:', JSON.stringify(errors));
      app.exit(errors.length || !r.tables || !r.exportEnabled ? 1 : 0);
    }, 1500));
  }
}

const isMac = process.platform === 'darwin';
Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(isMac ? [{role: 'appMenu'}] : []),
  {label: 'File', submenu: [isMac ? {role: 'close', label: 'Close window'} : {role: 'quit', label: 'Quit'}]},
  {label: 'Edit', submenu: [{role: 'undo', label: 'Undo'}, {role: 'redo', label: 'Redo'}, {type: 'separator'}, {role: 'cut', label: 'Cut'}, {role: 'copy', label: 'Copy'}, {role: 'paste', label: 'Paste'}, {role: 'selectAll', label: 'Select all'}]},
  {label: 'View', submenu: [{role: 'reload', label: 'Reload'}, {role: 'togglefullscreen', label: 'Full screen'}, {type: 'separator'}, {role: 'zoomIn', label: 'Zoom in'}, {role: 'zoomOut', label: 'Zoom out'}, {role: 'resetZoom', label: 'Actual size'}, {type: 'separator'}, {role: 'toggleDevTools', label: 'Developer tools'}]},
  {label: 'Help', submenu: [{label: 'Project page (GitHub)', click: () => shell.openExternal('https://github.com/visavv/relational-schema-drawer')}]}
]));

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (!isMac || smoke) app.quit(); });
