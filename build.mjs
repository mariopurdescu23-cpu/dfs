import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { contactEmail, createPages, processShortcuts } from './pages.mjs';
import { services } from './services.mjs';
import { testimonials } from './testimonials.mjs';

const staticOnly = process.argv.includes('--static');

const routes = {
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/app.js': ['app.js', 'application/javascript; charset=utf-8'],
  '/cursor.js': ['cursor.js', 'application/javascript; charset=utf-8'],
  '/assets/gsap.min.js': ['assets/gsap.min.js', 'application/javascript; charset=utf-8'],
  '/assets/foraj-dfs.webp': ['assets/foraj-dfs.webp', 'image/webp'],
  '/assets/sigla-hero.webp': ['assets/sigla-hero.webp', 'image/webp'],
  '/assets/sigla-nav.webp': ['assets/sigla-nav.webp', 'image/webp'],
  '/assets/sigla-dfs.png': ['assets/sigla-dfs.png', 'image/png'],
  '/assets/favicon-dfs.png': ['assets/favicon-dfs.png', 'image/png'],
  '/assets/utilaj-hero.webp': ['assets/utilaj-hero.webp', 'image/webp'],
};

for (const { image } of services) {
  const file = 'assets/' + image.file;
  routes['/' + file] = [file, 'image/webp'];
}

for (const { photo } of testimonials) {
  const file = 'assets/testimoniale/' + photo;
  routes['/' + file] = [file, 'image/webp'];
}

const fontTypes = { woff2: 'font/woff2', css: 'text/css; charset=utf-8', txt: 'text/plain; charset=utf-8' };
for (const name of await readdir(new URL('./dist/assets/fonts/', import.meta.url))) {
  const type = fontTypes[name.split('.').at(-1)];
  if (type) routes[`/assets/fonts/${name}`] = [`assets/fonts/${name}`, type];
}

const assets = staticOnly ? [] : await Promise.all(Object.entries(routes).map(async ([route, [file, type]]) => {
  const bytes = await readFile(new URL(`./dist/${file}`, import.meta.url));
  const version = /\.(css|js)$/.test(file) ? createHash('sha256').update(bytes).digest('hex').slice(0, 12) : undefined;
  return [route, { type, base64: bytes.toString('base64'), version }];
}));

const versions = Object.fromEntries(assets.filter(([, { version }]) => version)
  .map(([route, { version }]) => [route.slice(1), version]));
for (const { path, html, hostedHtml } of createPages(versions)) {
  const folder = new URL(`./dist/${path}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), html);
  if (!staticOnly) {
    assets.push(['/' + path, { type: 'text/html; charset=utf-8', base64: Buffer.from(hostedHtml).toString('base64') }]);
  }
}

const redirects = [];
for (const { locale, path, target, label } of processShortcuts()) {
  redirects.push(['/' + path, target]);
  const folder = new URL(`./dist/${path}`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), `<!doctype html><html lang="${locale}"><meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=../index.html#proces"><title>${label}</title>
<a href="../index.html#proces">${label}</a></html>\n`);
}

if (!staticOnly) {
  const worker = await readFile(new URL('./worker.mjs', import.meta.url), 'utf8');
  const output = new URL('./dist/server/', import.meta.url);
  await mkdir(output, { recursive: true });
  await writeFile(new URL('index.js', output), `const contactEmail = ${JSON.stringify(contactEmail)};\nconst assets = new Map(${JSON.stringify(assets)});\nconst redirects = new Map(${JSON.stringify(redirects)});\n${worker}`);
}
