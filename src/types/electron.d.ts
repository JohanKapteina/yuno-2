export interface YunoDesktopBridge {
  isElectron: boolean
  platform: string
  getAppInfo: () => Promise<{
    isElectron: boolean
    platform: string
    version: string
    dataPath: string
    serverUrl: string
  }>
  loadData: () => Promise<unknown | null>
  saveData: (payload: unknown) => Promise<{ ok: boolean; path?: string; error?: string }>
  exportBackupDialog: (jsonText: string) => Promise<{ ok: boolean; canceled?: boolean; filePath?: string }>
  importBackupDialog: () => Promise<{ ok: boolean; canceled?: boolean; content?: string; filePath?: string }>
  openExternal: (url: string) => Promise<void>
  openYouTubeLogin: () => Promise<{ ok: boolean }>
  revealDataFile: () => Promise<{ ok: boolean }>
}

declare global {
  interface Window {
    yunoDesktop?: YunoDesktopBridge
  }
}
