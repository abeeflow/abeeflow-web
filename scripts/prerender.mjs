// Genera el HTML de cada página después del build (npm run build).
//
// 1. Carga el render del servidor (dist-ssr/entry-server.js).
// 2. Por cada página, pone su HTML dentro de <div id="root"> y ajusta
//    título, descripción, URL canónica y vistas previas para redes.
// 3. Escribe dist/index.html, dist/vetsuite/index.html, etc.
//
// Es el mismo contenido que dibuja React en el navegador: no hay una
// versión distinta para buscadores.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const SITE = 'https://www.abeeflow.com';

const escapeAttr = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Reemplaza un valor que debe existir: si index.html cambia y la etiqueta
// ya no está, el build falla en vez de publicar una página sin ella.
const replaceOnce = (html, pattern, value, label) => {
  if (!pattern.test(html)) throw new Error(`prerender: no se encontró ${label} en index.html`);
  return html.replace(pattern, value);
};

const { render, pages } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');

for (const page of pages) {
  const url = page.path === '/' ? `${SITE}/` : `${SITE}${page.path}`;
  const appHtml = render(page.path);
  let html = template;

  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`, 'el contenedor root');
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeText(page.title)}</title>`, '<title>');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(page.description)}$2`, 'la descripción');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'la URL canónica');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(page.title)}$2`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(page.description)}$2`, 'og:description');
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeAttr(page.title)}$2`, 'twitter:title');
  html = replaceOnce(html, /(<meta name="twitter:description" content=")[^"]*(")/, `$1${escapeAttr(page.description)}$2`, 'twitter:description');
  if (page.index) {
    // Qué es esta página, enlazada a la organización y al sitio.
    const webPage = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'es',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#organization` },
    };
    // < escapado: el texto no puede cerrar la etiqueta <script>.
    const json = JSON.stringify(webPage).replace(/</g, '\\u003c');
    html = replaceOnce(html, /<\/head>/, `    <script type="application/ld+json">${json}</script>\n</head>`, '</head>');
  } else {
    html = replaceOnce(html, /(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2', 'robots');
  }

  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path.slice(1), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerender: ${page.path} → ${file.slice(root.length + 1)} (${Math.round(appHtml.length / 1024)} KB de HTML)`);
}

await rm(ssrDir, { recursive: true, force: true });
