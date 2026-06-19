const { app, BrowserWindow } = require('electron');
 const path = require('path');
    
     // Detectamos si estamos en desarrollo basándonos en si la app está empaquetada
     const isDev = !app.isPackaged;
    
     function createWindow() {
       const win = new BrowserWindow({
         width: 1200,
        height: 800,
        title: "Mascolo Químicos - Facturador Local",
        webPreferences: {
          nodeIntegration: false,
          contextIsolation: true,
        },
      });
   
      // En desarrollo carga el servidor de Vite, en producción el archivo index.html
      if (isDev) {
       win.loadURL('http://localhost:5173');
        win.webContents.openDevTools();
      } else {
        win.loadFile(path.join(__dirname, 'dist/index.html'));
      }
    }
   
    app.whenReady().then(createWindow);
   
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });
   
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
      }
    });