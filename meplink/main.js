const { app, BrowserWindow, shell, ipcMain, net, dialog } = require('electron');
const path = require('path'), fs = require('fs'), QRCode = require('qrcode');
if (process.platform === 'linux') app.commandLine.appendSwitch('no-sandbox');
const open = url => { if (/^https:/.test(url)) shell.openExternal(url); };
const dir = () => path.join(app.getPath('downloads'), 'mep');
const recFile = () => path.join(app.getPath('userData'), 'downloads.json');
const rec = () => { try { return JSON.parse(fs.readFileSync(recFile())); } catch { return []; } };
const mine = f => typeof f === 'string' && path.resolve(f).startsWith(dir() + path.sep);

ipcMain.handle('dl', async (e, url, name) => {
  if (!/^https:/.test(url)) throw new Error('https only');
  fs.mkdirSync(dir(), { recursive: true });
  const file = path.join(dir(), String(name).replace(/[^\w.-]+/g, '_') + '.ipa');
  const res = await net.fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const total = +res.headers.get('content-length') || 0;
  const out = fs.createWriteStream(file); let size = 0;
  for await (const c of res.body) { size += c.length; out.write(c); e.sender.send('prog', { name, got: size, total }); }
  await new Promise(r => out.end(r));
  const item = { name, file, size, date: new Date().toISOString() };
  fs.writeFileSync(recFile(), JSON.stringify([item, ...rec().filter(x => x.file !== file)].slice(0, 50)));
  return item;
});
ipcMain.handle('list', () => rec().filter(x => fs.existsSync(x.file)));
ipcMain.handle('open', (e, f) => mine(f) && shell.openPath(f));
ipcMain.handle('show', (e, f) => mine(f) && shell.showItemInFolder(f));
ipcMain.handle('qr', (e, t) => QRCode.toDataURL(String(t), { width: 320, margin: 2 }));
ipcMain.handle('save', async (e, text) => {
  const r = await dialog.showSaveDialog({ defaultPath: 'apps.json', filters: [{ name: 'JSON', extensions: ['json'] }] });
  if (r.canceled) return false;
  fs.writeFileSync(r.filePath, String(text)); return true;
});

ipcMain.handle('head', async (e, url) => {
  if (!/^https:/.test(url)) throw new Error('https only');
  const r = await net.fetch(url, { method: 'HEAD' });
  return { status: r.status, size: +r.headers.get('content-length') || 0 };
});
ipcMain.handle('post', async (e, url, body) => {
  if (!/^https:\/\/github\.com\/login\//.test(url)) throw new Error('blocked');
  const r = await net.fetch(url, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' }, body: String(body) });
  return r.json();
});

app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 1100, height: 760, title: 'meplink', icon: path.join(__dirname, 'icon.png'),
    webPreferences: { webSecurity: false, preload: path.join(__dirname, 'preload.js') } }); // webSecurity off lets sources load without CORS limits
  w.setMenuBarVisibility(false);
  w.loadFile('index.html');
  w.webContents.setWindowOpenHandler(({ url }) => { open(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); open(url); } });
});
app.on('window-all-closed', () => app.quit());
