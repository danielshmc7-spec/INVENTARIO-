# Mi Control Académico

Gestor de cursos, unidades, evaluaciones, notas, calendario y estadísticas para Windows 10/11 (64 bits).

## Descargar
En **Releases** del repositorio:
- `MiControlAcademico-Setup-x.y.z.exe`: instalador (menú Inicio, escritorio opcional, desinstalador).
- `MiControlAcademico-Portable-x.y.z.exe`: se abre sin instalar.

Los datos se guardan en `%APPDATA%\MiControlAcademico`, también con la portable (no viajan con el .exe).
Para moverlos o respaldarlos usa **Ajustes > Exportar**. Actualizar no los borra.

Verificar descarga (PowerShell): `Get-FileHash .\archivo.exe` y comparar con `SHA256SUMS.txt`.

## Publicar en GitHub (primera vez)
1. Crea un repositorio vacío (público, para que funcione el aviso de actualizaciones).
2. En la carpeta del proyecto:
```
git init
git add .
git commit -m "Primera versión"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
git tag v1.0.0
git push origin v1.0.0
```
3. Espera a que termine la pestaña **Actions**. Los archivos aparecen en **Releases**.

## Nuevas versiones
Edita `src/index.html`, haz commit y push, y crea otra etiqueta (`v1.1.0`, `v2.0.0`).
La app avisa al abrirse; también en **Ayuda > Buscar actualizaciones**. Nunca reemplaza archivos sola.

## Desarrollo
Node 22: `npm ci`, luego `npm start`, `npm test` o `npm run dist`.

## Firma digital
Sin firma, SmartScreen puede advertir ("Más información > Ejecutar de todas formas").
Para reducirlo, firma con un certificado de firma de código (p. ej. Azure Trusted Signing, según disponibilidad en tu país,
o SignPath Foundation para proyectos de código abierto). Guarda las claves en GitHub Secrets, nunca en el repositorio.
