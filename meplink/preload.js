const { contextBridge, ipcRenderer } = require('electron');
const call = n => (...a) => ipcRenderer.invoke(n, ...a);
contextBridge.exposeInMainWorld('meplink', {
  download: call('dl'), list: call('list'), open: call('open'), show: call('show'), qr: call('qr'), save: call('save'), post: call('post'),
  onProgress: cb => ipcRenderer.on('prog', (e, p) => cb(p))
});
