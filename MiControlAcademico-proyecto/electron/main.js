const { app, BrowserWindow, Menu, dialog, shell } = require('electron');
const path = require('path');
const pkg = require('../package.json');
const NAME = 'Mi Control Académico';
// Carpeta de datos fija: la comparten la versión portable y la instalada.
app.setPath('userData', path.join(app.getPath('appData'), 'MiControlAcademico'));
app.setAppUserModelId(pkg.build?.appId || 'com.micontrolacademico.app');
let win;

const newer = (a, b) => a.localeCompare(b, undefined, { numeric: true }) > 0;
async function checkUpdates(manual) {
  const info = m => dialog.showMessageBox(win, { title: NAME, message: m });
  if (!pkg.repo) return manual && info(`Versión ${app.getVersion()}. Sin repositorio configurado.`);
  try {
    const r = await fetch(`https://api.github.com/repos/${pkg.repo}/releases/latest`);
    if (!r.ok) throw new Error(r.status);
    const rel = await r.json(), v = rel.tag_name.replace(/^v/, '');
    if (!newer(v, app.getVersion())) return manual && info(`Tienes la última versión (${app.getVersion()}).`);
    const { response } = await dialog.showMessageBox(win, {
      title: 'Actualización disponible', buttons: ['Abrir descarga', 'Más tarde'], cancelId: 1,
      message: `Instalada: ${app.getVersion()}  ·  Nueva: ${v}`, detail: (rel.body || '').slice(0, 1500)
    });
    if (response === 0) shell.openExternal(`https://github.com/${pkg.repo}/releases/latest`);
  } catch { if (manual) info('No se pudo comprobar. Revisa tu conexión a internet.'); }
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    win = new BrowserWindow({ width: 1280, height: 820, minWidth: 420, minHeight: 560, title: NAME,
      icon: path.join(__dirname, '../build/icon.png') });
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: 'Ver', submenu: [{ role: 'reload', label: 'Recargar' }, { role: 'zoomIn', label: 'Acercar' },
        { role: 'zoomOut', label: 'Alejar' }, { role: 'resetZoom', label: 'Tamaño normal' }, { role: 'togglefullscreen', label: 'Pantalla completa' }] },
      { label: 'Editar', role: 'editMenu' },
      { label: 'Ayuda', submenu: [{ label: 'Buscar actualizaciones', click: () => checkUpdates(true) },
        { label: 'Versión ' + app.getVersion(), enabled: false }] }
    ]));
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.loadFile(path.join(__dirname, '../app/index.html'))
      .catch(e => dialog.showErrorBox(NAME, 'No se pudo abrir la aplicación. Reinstálala.\n' + e.message));
    win.webContents.once('did-finish-load', () => checkUpdates(false));
  });
  app.on('window-all-closed', () => app.quit());
}
