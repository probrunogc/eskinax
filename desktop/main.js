// Eskinax para Windows: abre o app numa janela própria, sem navegador.
const { app, BrowserWindow, Menu, shell, powerSaveBlocker } = require('electron');
const path = require('path');
const fs = require('fs');

const APP_URL = 'https://probrunogc.github.io/eskinax/';
const prefsFile = () => path.join(app.getPath('userData'), 'janela.json');
const readPrefs = () => { try { return JSON.parse(fs.readFileSync(prefsFile(), 'utf8')); } catch { return {}; } };
const savePrefs = p => { try { fs.writeFileSync(prefsFile(), JSON.stringify(p)); } catch {} };

if (!app.requestSingleInstanceLock()) app.quit();
let win;

function createWindow() {
  const prefs = readPrefs();
  win = new BrowserWindow({
    width: 1366, height: 820, minWidth: 380, minHeight: 600,
    backgroundColor: '#0b0a09', title: 'Eskinax', show: false,
    icon: path.join(__dirname, 'icon.png'), autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, spellcheck: false }
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => {
    win.maximize();
    if (prefs.kiosk) win.setKiosk(true); else if (prefs.full) win.setFullScreen(true);
    win.show();
  });
  win.loadURL(APP_URL);

  // Sem internet e sem cópia guardada: mostra a tela de tentar de novo.
  win.webContents.on('did-fail-load', (_e, code, _desc, url, isMain) => {
    if (isMain && code !== -3 && url.startsWith(APP_URL)) win.loadFile(path.join(__dirname, 'offline.html'));
  });
  // Links de fora abrem no navegador normal.
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(APP_URL) && !url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); }
  });
  // Atalhos: F11 tela cheia, Ctrl+Shift+K modo caixa travado, F5 recarregar.
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown') return;
    const k = (i.key || '').toLowerCase();
    if (i.key === 'F11') { const v = !win.isFullScreen(); win.setFullScreen(v); savePrefs({ ...readPrefs(), full: v, kiosk: false }); e.preventDefault(); }
    else if (i.control && i.shift && k === 'k') { const v = !win.isKiosk(); win.setKiosk(v); savePrefs({ ...readPrefs(), kiosk: v }); e.preventDefault(); }
    else if (i.key === 'F5' || (i.control && k === 'r')) { win.loadURL(APP_URL); e.preventDefault(); }
  });
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  powerSaveBlocker.start('prevent-display-sleep'); // tela não apaga com o caixa aberto
  createWindow();
});
app.on('window-all-closed', () => app.quit());
