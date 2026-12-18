import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitio } from './src/datos.ts';

// Al publicar en GitHub Pages, .github/workflows/publicar.yml entrega la dirección
// (https://usuario.github.io) y la subcarpeta (/repositorio). Si no, se usa sitio.url.
export default defineConfig({
  // GitHub entrega http:// mientras no se marque "Enforce HTTPS"; el sitio siempre se publica con https
  site: (process.env.SITIO_URL || sitio.url).replace(/^http:/, 'https:'),
  base: process.env.SITIO_BASE || '/',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
  build: { inlineStylesheets: 'auto' },
});
