// Server entry used only at build time (scripts/prerender.mjs) to turn every page into real HTML.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';

export { schemaFor } from './seo/schema.js';
export { pages, notFoundPage } from './data/seo.js';

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
export { headFor, ldScript, base } from './seo/head.js';
export const sitemapExclude = ['/privacy-policy', '/terms'];
