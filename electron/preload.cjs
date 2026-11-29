const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('yunoDesktop', {
  isElectron: true,
  platform: process.platform,
  getAppInfo: () => ipcRenderer.invoke('yuno:get-app-info'),
  loadData: () => ipcRenderer.invoke('yuno:load-data'),
  saveData: (payload) => ipcRenderer.invoke('yuno:save-data', payload),
  exportBackupDialog: (jsonText) => ipcRenderer.invoke('yuno:export-backup-dialog', jsonText),
  importBackupDialog: () => ipcRenderer.invoke('yuno:import-backup-dialog'),
  openExternal: (url) => ipcRenderer.invoke('yuno:open-external', url),
  openYouTubeLogin: () => ipcRenderer.invoke('yuno:open-youtube-login'),
  revealDataFile: () => ipcRenderer.invoke('yuno:reveal-data-file'),
})
