import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { spawn } from 'child_process';

let mainWindow: BrowserWindow | null = null;
let nextProcess: any = null;

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Load the index.html of the app.
  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../out/index.html'));
  } else {
    // 在开发模式下启动 Next.js 服务
    mainWindow.loadURL('http://localhost:3000');
  }

  // 打开 DevTools
  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools();
  }
};

// 在开发模式下启动 Next.js 应用
const startNextDev = () => {
  if (!app.isPackaged) {
    nextProcess = spawn('npm', ['run', 'dev'], {
      cwd: __dirname,
      stdio: 'inherit',
      shell: true,
    });
    
    nextProcess.on('error', (err: any) => {
      console.error('Failed to start Next.js development server:', err);
    });
    
    nextProcess.on('close', (code: any) => {
      console.log(`Next.js development server process exited with code ${code}`);
    });
  }
};

// 当 Electron 完成初始化并准备创建浏览器窗口时调用此方法
app.on('ready', () => {
  startNextDev();
  createWindow();
});

// 当所有窗口都关闭时退出应用
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
  
  // 结束 Next.js 进程
  if (nextProcess) {
    nextProcess.kill();
  }
});

app.on('activate', () => {
  // 在 macOS 上，当单击 dock 图标且没有其他窗口打开时，通常会重新创建一个窗口
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});