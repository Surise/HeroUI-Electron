import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// 获取 __dirname 的 ES 模块兼容写法
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let mainWindow = null;
let nextProcess = null;

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
// 由于 electron-squirrel-startup 是 CommonJS 模块，我们需要使用 createRequire
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../out/index.html'));
  } else {
    // 在开发模式下加载 Next.js 应用
    mainWindow.loadURL('http://localhost:3000').catch(err => {
      console.error('Failed to load Next.js app on port 3000:', err);
      // 如果 3000 端口不可用，尝试 3001 端口
      mainWindow.loadURL('http://localhost:3001').catch(err => {
        console.error('Failed to load Next.js app on port 3001:', err);
      });
    });
  }

  if (!app.isPackaged) {
    mainWindow.webContents.openDevTools();
  }
};

const startNextDev = () => {
  if (!app.isPackaged) {
    nextProcess = spawn('npm', ['run', 'dev'], {
      cwd: path.join(__dirname, '..'), // 在项目根目录运行命令
      stdio: 'pipe',
      shell: true,
    });
    
    // 输出 Next.js 进程的日志
    nextProcess.stdout.on('data', (data) => {
      console.log(`Next.js stdout: ${data}`);
    });
    
    nextProcess.stderr.on('data', (data) => {
      console.error(`Next.js stderr: ${data}`);
    });
    
    nextProcess.on('error', (err) => {
      console.error('Failed to start Next.js development server:', err);
    });
    
    nextProcess.on('close', (code) => {
      console.log(`Next.js development server process exited with code ${code}`);
    });
  }
};

app.on('ready', () => {
  startNextDev();
  createWindow();
  
  // 如果在开发模式下，添加重试机制
  if (!app.isPackaged) {
    const retryLoad = (port = 3000) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.loadURL(`http://localhost:${port}`).catch(err => {
          console.error(`Failed to load Next.js app on port ${port}, retrying in 2 seconds:`, err);
          const nextPort = port === 3000 ? 3001 : 3000;
          setTimeout(() => retryLoad(nextPort), 2000);
        });
      }
    };
    
    // 初始加载失败时启动重试机制
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.once('did-fail-load', () => retryLoad());
    }
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
  
  if (nextProcess) {
    nextProcess.kill();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});