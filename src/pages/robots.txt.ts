import { absoluta } from '../lib/util.ts';

export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluta('/sitemap-index.xml')}\n`);
