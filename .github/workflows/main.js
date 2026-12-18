const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
if (process.platform === 'linux') app.commandLine.appendSwitch('no-sandbox');
const open = url => { if (/^https:/.test(url)) shell.openExternal(url); };
app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 520, height: 900, title: 'meplink', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { webSecurity: false } }); // lets sources load without CORS limits
  w.setMenuBarVisibility(false);
  w.loadFile('index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { open(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); open(url); } });
});
app.on('window-all-closed', () => app.quit());
