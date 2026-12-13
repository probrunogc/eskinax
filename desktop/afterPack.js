// Coloca o ícone e o nome do Eskinax no .exe (sem precisar de Windows pra compilar).
const fs = require('fs');
const path = require('path');
module.exports = async ctx => {
  if (ctx.electronPlatformName !== 'win32') return;
  const R = await import('resedit');
  const exe = path.join(ctx.appOutDir, ctx.packager.appInfo.productFilename + '.exe');
  const e = R.NtExecutable.from(fs.readFileSync(exe), { ignoreCert: true });
  const res = R.NtExecutableResource.from(e);
  const ico = R.Data.IconFile.from(fs.readFileSync(path.join(__dirname, 'icon.ico')));
  const groups = R.Resource.IconGroupEntry.fromEntries(res.entries);
  const gid = groups.length ? groups[0].id : 1, lang = groups.length ? groups[0].lang : 1033;
  R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, gid, lang, ico.icons.map(i => i.data));
  const vi = R.Resource.VersionInfo.fromEntries(res.entries)[0];
  if (vi) {
    const v = ctx.packager.appInfo.version.split('.').map(Number);
    vi.setFileVersion(v[0], v[1], v[2], 0); vi.setProductVersion(v[0], v[1], v[2], 0);
    for (const l of vi.getAllLanguagesForStringValues())
      vi.setStringValues(l, { FileDescription: 'Eskinax', ProductName: 'Eskinax', CompanyName: 'Eskina Lounge', InternalName: 'Eskinax', OriginalFilename: 'Eskinax.exe', LegalCopyright: 'Eskina Lounge' });
    vi.outputToResourceEntries(res.entries);
  }
  res.outputResource(e);
  fs.writeFileSync(exe, Buffer.from(e.generate()));
  console.log('  • ícone e nome aplicados em', path.basename(exe));
};
