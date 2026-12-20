// Builds the <head> tags for each page. Used by vite.config.js (dev) and scripts/prerender.mjs (build).
import { site } from '../config/site.js';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const base = site.domain.replace(/\/$/, '');
export const urlFor = (path) => base + (path === '/' ? '/' : path);

export function headFor(p, { noindex = false } = {}) {
  const url = urlFor(p.path);
  const img = base + site.ogImage;
  return `<!--head-start-->
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />
    ${noindex ? '' : `<link rel="canonical" href="${url}" />`}
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_AE" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:width" content="1600" />
    <meta property="og:image:height" content="1067" />
    <meta name="twitter:card" content="summary_large_image" />
    ${site.twitterHandle ? `<meta name="twitter:site" content="${esc(site.twitterHandle)}" />` : ''}
    <meta name="twitter:title" content="${esc(p.title)}" />
    <meta name="twitter:description" content="${esc(p.description)}" />
    <meta name="twitter:image" content="${img}" />
    ${site.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(site.googleSiteVerification)}" />` : ''}
    ${site.bingSiteVerification ? `<meta name="msvalidate.01" content="${esc(site.bingSiteVerification)}" />` : ''}
    <!--head-end-->`;
}

export const ldScript = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
