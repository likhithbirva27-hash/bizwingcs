import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pages } from './src/data/seo.js';
import { headFor } from './src/seo/head.js';

// Puts the home page's <head> tags into index.html. At build time scripts/prerender.mjs then writes
// one fully rendered HTML file per page, plus 404.html, sitemap.xml and robots.txt.
function headTags() {
  return {
    name: 'bizwing-head',
    transformIndexHtml(html) {
      return html.replace('<!--app-head-->', headFor(pages[0]));
    },
  };
}

export default defineConfig({
  plugins: [react(), headTags()],
  server: { host: true, port: 3000 },
});
