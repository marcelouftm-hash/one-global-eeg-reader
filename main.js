// One Global EEG Reader - janela do aplicativo (Electron)
const { app, BrowserWindow, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Ao abrir um .EX0, devolve os arquivos do mesmo exame que estão na mesma pasta
ipcMain.handle('eeg:siblings', async (_e, p) => {
  if (!p || !/\.(ex\d|eeg)$/i.test(p)) return [];
  const dir = path.dirname(p);
  const base = path.basename(p).replace(/\.[^.]+$/, '');
  const low = base.toLowerCase();
  const out = [];
  const add = (full, n) => { try { if (fs.statSync(full).size <= 20e6) out.push({ name: n, data: fs.readFileSync(full) }); } catch (e) {} };
  // Neuromap: .evt, .fas, .xml, .fft ao lado do .EX0
  for (const n of fs.readdirSync(dir)) {
    const ext = path.extname(n).toLowerCase();
    if (['.evt', '.fas', '.xml', '.fft'].includes(ext) && n.replace(/\.[^.]+$/, '').toLowerCase() === low) add(path.join(dir, n), n);
  }
  // BW/Neurovirtual: eventos e montagens na subpasta <exame>_ScoringData
  const sd = path.join(dir, base + '_ScoringData');
  if (fs.existsSync(sd)) for (const n of fs.readdirSync(sd)) {
    const ext = path.extname(n).toLowerCase();
    if (ext === '.evxml' || ext === '.montages') add(path.join(sd, n), n);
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
