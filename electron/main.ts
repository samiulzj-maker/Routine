import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { setDatabasePath, getDatabase, loadProjectStateFromDb, saveProjectStateToDb } from '../src/db/sqliteManager.js';
import { ProjectState } from '../src/types';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  const userDataPath = app.getPath('userData');
  const sqliteDbPath = path.join(userDataPath, 'database.db');
  
  console.log('[Electron Main] Storing SQLite database at:', sqliteDbPath);
  setDatabasePath(sqliteDbPath);

  // Initialize SQLite database
  getDatabase().catch((err) => {
    console.error('[Electron Main] Failed to initialize SQLite database:', err);
  });

  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: 'Smart Routine Maker',
    icon: path.join(__dirname, '../public/favicon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  const devServerUrl = process.env.VITE_DEV_SERVER_URL || 'http://localhost:3000';
  const isDev = process.env.NODE_ENV !== 'production' && !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL(devServerUrl);
    // mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// IPC Handlers for SQLite Database Operations
ipcMain.handle('db:load-state', async () => {
  try {
    const state = await loadProjectStateFromDb();
    return state;
  } catch (err) {
    console.error('[IPC db:load-state Error]:', err);
    throw err;
  }
});

ipcMain.handle('db:save-state', async (_event, state: ProjectState) => {
  try {
    const db = await getDatabase();
    saveProjectStateToDb(state, db);
    return { success: true };
  } catch (err) {
    console.error('[IPC db:save-state Error]:', err);
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
