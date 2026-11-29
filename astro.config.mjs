import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tasteskill.org',
  output: 'static',
  integrations: [sitemap()],
});
