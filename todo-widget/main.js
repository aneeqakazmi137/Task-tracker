const { app, BrowserWindow, screen } = require('electron')

let win

app.whenReady().then(() => {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize

  win = new BrowserWindow({
    width: 380,
    height: 580,
    x: width - 395,
    y: height - 595,
    alwaysOnTop: true,
    frame: false,
    resizable: false,
    skipTaskbar: false,
    transparent: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  win.loadFile('index.html')
})

app.on('window-all-closed', () => app.quit())
