// Runs after `vite build` and `vite build --ssr`. Writes real, crawlable HTML for every page so
// Google sees the full content without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

function fail(msg) {
  console.error(`\n[prerender] ${msg}\n`);
  process.exit(1);
}

const templateFile = path.join(dist, 'index.html');
if (!fs.existsSync(templateFile)) fail('dist/index.html not found – run `vite build` first.');
const entry = path.join(ssrDir, 'entry-server.js');
if (!fs.existsSync(entry)) fail('dist-ssr/entry-server.js not found – run `vite build --ssr src/entry-server.jsx --outDir dist-ssr` first.');

const { render, schemaFor, pages, notFoundPage, headFor, ldScript, base, sitemapExclude } = await import(pathToFileURL(entry).href);

if (base.includes('yourdomain')) fail('site.domain in src/config/site.js is still the placeholder. Set your real domain before building.');

const template = fs.readFileSync(templateFile, 'utf8');
const HEAD = /<!--head-start-->[\s\S]*?<!--head-end-->/;
if (!HEAD.test(template) || !template.includes('<div id="root"></div>')) fail('index.html template is missing the head markers or the empty #root div.');

function page(p, { noindex = false } = {}) {
  let body;
  try {
    body = render(p.path);
  } catch (err) {
    fail(`Rendering ${p.path} failed: ${err.stack || err}`);
  }
  const head = headFor(p, { noindex }) + (noindex ? '' : `\n    ${ldScript(schemaFor(p.path))}`);
  return template.replace(HEAD, () => head).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

// Pages other than the home page go in dist/_pages/ so they never clash with real folders on Apache/LiteSpeed.
// .htaccess maps /services/tax-advisory -> /_pages/services/tax-advisory.html.
const pagesDir = path.join(dist, '_pages');
fs.rmSync(pagesDir, { recursive: true, force: true });
for (const p of pages) {
  const file = p.path === '/' ? templateFile : path.join(pagesDir, `${p.path.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(p));
  console.log(`[prerender] ${p.path}`);
}
fs.writeFileSync(path.join(dist, '404.html'), page(notFoundPage, { noindex: true }));

// Remove per-route folders left over from older builds.
for (const p of pages.slice(1)) {
  const legacy = path.join(dist, p.path.slice(1), 'index.html');
  if (fs.existsSync(legacy)) fs.rmSync(legacy);
}

const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter((p) => !sitemapExclude.includes(p.path))
  .map((p) => {
    const loc = base + (p.path === '/' ? '/' : p.path);
    const priority = p.path === '/' ? '1.0' : p.path.split('/').length === 3 ? '0.9' : '0.7';
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`[prerender] ${pages.length} pages + 404.html, sitemap.xml and robots.txt written for ${base}`);
