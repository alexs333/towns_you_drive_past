// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, BASE } from './src/site.config.mjs';

export default defineConfig({
  site: SITE_URL,
  base: BASE,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    // Emits /towns/gayndah/index.html — clean URLs on every static host.
    format: 'directory',
  },
});
