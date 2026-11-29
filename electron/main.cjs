const { app, BrowserWindow, dialog, ipcMain, Menu, session, shell } = require('electron')
const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')

const IS_DEV = Boolean(process.env.YUNO_DEV_URL)
const DEV_URL = process.env.YUNO_DEV_URL || 'http://127.0.0.1:5173'
const DIST_DIR = path.join(__dirname, '..', 'dist')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.wasm': 'application/wasm',
}

let mainWindow = null
let localServer = null
let localBaseUrl = null

function getDataFilePath() {
  return path.join(app.getPath('userData'), 'yuno-data.json')
}

function readPersistedData() {
  const dataPath = getDataFilePath()
  try {
    if (!fs.existsSync(dataPath)) return null
    const raw = fs.readFileSync(dataPath, 'utf8')
    return JSON.parse(raw)
  } catch (err) {
    console.error('[Yuno Desktop] Failed to read yuno-data.json:', err)
    return null
  }
}

function writePersistedData(payload) {
  const dataPath = getDataFilePath()
  const tmpPath = `${dataPath}.tmp`
  try {
    fs.mkdirSync(path.dirname(dataPath), { recursive: true })
    fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), 'utf8')
    fs.renameSync(tmpPath, dataPath)
    return { ok: true, path: dataPath }
  } catch (err) {
    console.error('[Yuno Desktop] Failed to write yuno-data.json:', err)
    return { ok: false, error: String(err) }
  }
}

/**
 * Lightweight local HTTP server on 127.0.0.1 (ephemeral free port)
 * so production BrowserWindow loads over http://127.0.0.1:<port>/ with
 * clean Referer handling (prevents YouTube Error 150/153 & Wikimedia issues).
 */
function startLocalDistServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1')
        let relPath = decodeURIComponent(reqUrl.pathname)
        if (relPath === '/' || relPath === '') {
          relPath = '/index.html'
        }

        const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '')
        let filePath = path.join(DIST_DIR, safePath)

        if (!filePath.startsWith(DIST_DIR)) {
          res.writeHead(403)
          res.end('Forbidden')
          return
        }

        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          filePath = path.join(DIST_DIR, 'index.html')
        }

        const ext = path.extname(filePath).toLowerCase()
        const contentType = MIME_TYPES[ext] || 'application/octet-stream'
        res.writeHead(200, {
          'Content-Type': contentType,
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
        })
        fs.createReadStream(filePath).pipe(res)
      } catch (err) {
        res.writeHead(500)
        res.end(`Server error: ${err.message}`)
      }
    })

    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      localServer = server
      localBaseUrl = `http://127.0.0.1:${addr.port}`
      resolve(localBaseUrl)
    })
  })
}

function configureSessionHeaders(originUrl) {
  const filter = {
    urls: [
      'https://*.youtube.com/*',
      'https://*.youtube-nocookie.com/*',
      'https://*.googlevideo.com/*',
      'https://*.wikimedia.org/*',
      'https://*.wikipedia.org/*',
    ],
  }

  session.defaultSession.webRequest.onBeforeSendHeaders(filter, (details, callback) => {
    const headers = { ...details.requestHeaders }
    const isYoutube =
      details.url.includes('youtube.com') ||
      details.url.includes('youtube-nocookie.com') ||
      details.url.includes('googlevideo.com')

    if (isYoutube && !headers.Referer && !headers.referer) {
      headers.Referer = `${originUrl}/`
    }
    if (
      (details.url.includes('wikimedia.org') || details.url.includes('wikipedia.org')) &&
      !headers['User-Agent']
    ) {
      headers['User-Agent'] = 'YunoAtlas/2.0 (https://github.com/JohanKapteina/yuno-2)'
    }
    callback({ requestHeaders: headers })
  })
}

function openYouTubeLoginWindow() {
  const loginWin = new BrowserWindow({
    width: 520,
    height: 680,
    title: 'YouTube Premium Anmeldung · Yuno 2.0',
    backgroundColor: '#FFFFFF',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })
  loginWin.loadURL('https://accounts.google.com/ServiceLogin?service=youtube&continue=https%3A%2F%2Fwww.youtube.com%2F')
}

function buildAppMenu() {
  const isMac = process.platform === 'darwin'
  const template = [
    ...(isMac
      ? [
          {
            label: app.name,
            submenu: [
              { role: 'about', label: 'Über Yuno 2.0' },
              { type: 'separator' },
              {
                label: 'YouTube Premium anmelden…',
                click: () => openYouTubeLoginWindow(),
              },
              {
                label: 'Datenordner im Finder zeigen',
                click: () => shell.showItemInFolder(getDataFilePath()),
              },
              { type: 'separator' },
              { role: 'services' },
              { type: 'separator' },
              { role: 'hide' },
              { role: 'hideOthers' },
              { role: 'unhide' },
              { type: 'separator' },
              { role: 'quit', label: 'Yuno 2.0 beenden' },
            ],
          },
        ]
      : []),
    {
      label: 'Bearbeiten',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
      ],
    },
    {
      label: 'Ansicht',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Fenster',
      submenu: [{ role: 'minimize' }, { role: 'zoom' }, { role: 'close' }],
    },
  ]

  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

async function createMainWindow() {
  const targetUrl = IS_DEV ? DEV_URL : await startLocalDistServer()
  configureSessionHeaders(targetUrl)

  mainWindow = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    title: 'Yuno 2.0',
    backgroundColor: '#F5F5F7',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    trafficLightPosition: process.platform === 'darwin' ? { x: 18, y: 22 } : undefined,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      webviewTag: false,
    },
  })

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url)
    }
    return { action: 'deny' }
  })

  await mainWindow.loadURL(targetUrl)

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

function registerIpcHandlers() {
  ipcMain.handle('yuno:get-app-info', () => ({
    isElectron: true,
    platform: process.platform,
    version: app.getVersion(),
    dataPath: getDataFilePath(),
    serverUrl: localBaseUrl || DEV_URL,
  }))

  ipcMain.handle('yuno:load-data', () => readPersistedData())

  ipcMain.handle('yuno:save-data', (_event, payload) => writePersistedData(payload))

  ipcMain.handle('yuno:export-backup-dialog', async (_event, jsonText) => {
    const dateStamp = new Date().toISOString().slice(0, 10)
    const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
      title: 'Yuno 2.0 Backup exportieren',
      defaultPath: `yuno-2-backup-${dateStamp}.json`,
      filters: [{ name: 'JSON Backup', extensions: ['json'] }],
    })
    if (canceled || !filePath) return { ok: false, canceled: true }
    fs.writeFileSync(filePath, jsonText, 'utf8')
    return { ok: true, filePath }
  })

  ipcMain.handle('yuno:import-backup-dialog', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
      title: 'Yuno 2.0 Backup importieren',
      properties: ['openFile'],
      filters: [{ name: 'JSON Backup', extensions: ['json'] }],
    })
    if (canceled || !filePaths.length) return { ok: false, canceled: true }
    const content = fs.readFileSync(filePaths[0], 'utf8')
    return { ok: true, content, filePath: filePaths[0] }
  })

  ipcMain.handle('yuno:open-external', (_event, url) => {
    if (typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'))) {
      return shell.openExternal(url)
    }
    return undefined
  })

  ipcMain.handle('yuno:open-youtube-login', () => {
    openYouTubeLoginWindow()
    return { ok: true }
  })

  ipcMain.handle('yuno:reveal-data-file', () => {
    const dataPath = getDataFilePath()
    if (fs.existsSync(dataPath)) {
      shell.showItemInFolder(dataPath)
    } else {
      shell.openPath(app.getPath('userData'))
    }
    return { ok: true }
  })
}

const gotSingleInstanceLock = app.requestSingleInstanceLock()

if (!gotSingleInstanceLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.focus()
    }
  })

  app.whenReady().then(async () => {
    registerIpcHandlers()
    buildAppMenu()
    await createMainWindow()

    app.on('activate', async () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        await createMainWindow()
      }
    })
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit()
    }
  })

  app.on('before-quit', () => {
    if (localServer) {
      localServer.close()
      localServer = null
    }
  })
}
