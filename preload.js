// Ponte mínima: deixa a página pedir os arquivos irmãos do exame (.evt, .fas, .xml, .fft)
const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('eegNative', {
  siblings: (file) => ipcRenderer.invoke('eeg:siblings', webUtils.getPathForFile(file))
});
