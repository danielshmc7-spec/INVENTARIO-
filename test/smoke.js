const { app, BrowserWindow } = require('electron');
const path = require('path'), os = require('os'), fs = require('fs');
app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'mca-')));
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false, width: 1280, height: 820 }), errors = [];
  w.webContents.on('console-message', e => { if (e.level === 'error') errors.push(e.message); });
  let saved = 0;
  w.webContents.session.on('will-download', (ev, item) => { saved++; item.setSavePath(path.join(app.getPath('userData'), item.getFilename())); });
  const run = c => w.webContents.executeJavaScript(c), wait = () => new Promise(r => setTimeout(r, 1500));
  await w.loadFile(path.join(__dirname, '../app/index.html'));
  const libs = await run(`!!(window.jspdf&&window.XLSX)`);
  for (const v of ['panel','cursos','evaluaciones','notas','calendario','estadisticas','ajustes']) await run(`location.hash='${v}';new Promise(r=>setTimeout(r,100))`);
  await run(`db.courses.push({id:'t1',name:'Prueba',color:'#4f46e5',status:'activo',units:[],types:[]});save()`);
  w.reload(); await wait();
  const persisted = await run(`db.courses.some(c=>c.id=='t1')`);
  await run(`exp()`); await wait();
  console.log({ libs, persisted, saved, errors });
  app.exit(libs && persisted && saved === 1 && !errors.length ? 0 : 1);
});
