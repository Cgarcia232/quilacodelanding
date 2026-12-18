import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitio } from './src/datos.ts';

export default defineConfig({
  site: sitio.url,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
  build: { inlineStylesheets: 'auto' },
});
