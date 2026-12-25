// Genera app/ (copia sin dependencia de internet). src/index.html no se modifica.
const fs = require('fs'), path = require('path');
fs.rmSync('app', { recursive: true, force: true });
fs.mkdirSync('app/vendor', { recursive: true });
let html = fs.readFileSync('src/index.html', 'utf8');
const swap = (re, to) => { if (!re.test(html)) throw new Error('No encontrado: ' + re); html = html.replace(re, () => to); };
const libs = { 'jspdf.umd.min.js': 'jspdf/dist', 'jspdf.plugin.autotable.min.js': 'jspdf-autotable/dist', 'xlsx.full.min.js': 'xlsx/dist' };
for (const [file, dir] of Object.entries(libs)) {
  fs.copyFileSync(path.join('node_modules', dir, file), 'app/vendor/' + file);
  swap(new RegExp('https://cdnjs[^"]*/' + file.replaceAll('.', '\\.')), 'vendor/' + file);
}
const css = [400, 500, 600, 700].map(w => {
  const f = `inter-latin-${w}-normal.woff2`;
  fs.copyFileSync('node_modules/@fontsource/inter/files/' + f, 'app/vendor/' + f);
  return `@font-face{font-family:Inter;font-weight:${w};src:url(vendor/${f}) format('woff2')}`;
}).join('');
swap(/<link href="https:\/\/fonts\.googleapis[^>]*>/, `<style>${css}</style>`);
// Puente: las exportaciones usaban claude.use('downloads'), que no existe fuera de Claude.
swap(/<title>/, `<script>window.claude={use:async()=>({save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}})}</script><title>`);
fs.writeFileSync('app/index.html', html);
