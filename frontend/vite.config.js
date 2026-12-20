import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { site } from './src/config/site.js';
import { pages, notFoundPage } from './src/data/seo.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = site.domain.replace(/\/$/, '');

function headFor(p) {
  const url = base + p.path;
  const img = base + site.ogImage;
  return `<!--head-start-->
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${img}" />
    <meta name="twitter:card" content="summary_large_image" />
    <!--head-end-->`;
}

function jsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: site.name,
    legalName: site.legalName,
    description: site.shortDescription,
    knowsAbout: ['AML/CFT compliance', 'Outsourced MLRO', 'goAML reporting', 'KYC and sanctions screening', 'AML audit', 'UAE corporate tax and VAT', 'Accounting and bookkeeping', 'IT and cybersecurity'],
    url: base + '/',
    logo: base + '/logo.svg',
    image: base + site.ogImage,
    telephone: site.phone,
    email: site.email,
    address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: site.city || 'Dubai', addressCountry: 'AE' },
    areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
    ...(sameAs.length ? { sameAs } : {}),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function staticSeo() {
  let outDir;
  let isBuild = false;
  return {
    name: 'bizwing-static-seo',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
      isBuild = c.command === 'build';
    },
    transformIndexHtml(html) {
      return html.replace('<!--app-head-->', `${headFor(pages[0])}\n    ${jsonLd()}`);
    },
    closeBundle() {
      const indexFile = path.join(outDir, 'index.html');
      if (!isBuild || !fs.existsSync(indexFile)) return;
      const html = fs.readFileSync(indexFile, 'utf8');
      const swap = (p) => html.replace(/<!--head-start-->[\s\S]*?<!--head-end-->/, headFor(p));
      for (const p of pages.slice(1)) {
        const dir = path.join(outDir, p.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), swap(p));
      }
      fs.writeFileSync(path.join(outDir, '404.html'), swap(notFoundPage).replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));
      const today = new Date().toISOString().slice(0, 10);
      const urls = pages
        .map((p) => `  <url><loc>${base}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`)
        .join('\n');
      fs.writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), staticSeo()],
  server: { host: true, port: 3000 },
});
