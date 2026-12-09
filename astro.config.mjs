// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Used for canonical URLs and Open Graph tags.
  site: 'https://www.createunsw.com.au',
  // Pages build to /about/index.html etc., matching the old Jekyll permalinks (/:name/).
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  // Keep the spaces between elements written on separate lines (Astro 7 strips them by default),
  // so inline buttons, icons and links are spaced as they were on the Jekyll site.
  compressHTML: true,
});
