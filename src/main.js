// MAIN PROCESS: creates the app window and handles saving/loading data.
// It runs in Node.js, so it can read and write files on the computer.
import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import fs from 'node:fs/promises';
import started from 'electron-squirrel-startup';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

// Where habits are saved:
// Mac:     ~/Library/Application Support/Habit Tracker/habits.json
// Windows: %APPDATA%\Habit Tracker\habits.json
const dataFile = () => path.join(app.getPath('userData'), 'habits.json');

// Load saved habits (or start with an empty list the first time).
ipcMain.handle('habits:load', async () => {
  try {
    const text = await fs.readFile(dataFile(), 'utf8');
    return JSON.parse(text);
  } catch {
    return { habits: [] };
  }
});

// Save habits to the file.
ipcMain.handle('habits:save', async (_event, data) => {
  await fs.mkdir(path.dirname(dataFile()), { recursive: true });
  await fs.writeFile(dataFile(), JSON.stringify(data, null, 2), 'utf8');
  return true;
});

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    minWidth: 520,
    minHeight: 500,
    title: 'Habit Tracker',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
    },
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Developer Tools are off by default. Open them any time with
  // Cmd + Option + I (Mac) or Ctrl + Shift + I (Windows).
};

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
