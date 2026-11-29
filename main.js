// One Global EEG Reader - janela do aplicativo (Electron)
const { app, BrowserWindow, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Ao abrir um .EX0, devolve os arquivos do mesmo exame que estão na mesma pasta
ipcMain.handle('eeg:siblings', async (_e, p) => {
  if (!p || !/\.ex\d$/i.test(p)) return [];
  const dir = path.dirname(p);
  const base = path.basename(p).replace(/\.[^.]+$/, '').toLowerCase();
  const out = [];
  for (const n of fs.readdirSync(dir)) {
    const ext = path.extname(n).toLowerCase();
    if (!['.evt', '.fas', '.xml', '.fft'].includes(ext)) continue;
    if (n.replace(/\.[^.]+$/, '').toLowerCase() !== base) continue;
    const full = path.join(dir, n);
    if (fs.statSync(full).size > 20e6) continue;
    out.push({ name: n, data: fs.readFileSync(full) });
  }
  return out;
});

function criarJanela() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1000,
    minHeight: 640,
    title: 'One Global EEG Reader',
    backgroundColor: '#ffffff',
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  // Links externos abrem no navegador padrão
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  criarJanela();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on('window-all-closed', () => app.quit());
