// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio propio (comprado en Cloudflare). Si cambia, actualízalo aquí y en public/robots.txt.
export default defineConfig({
  site: 'https://ikerroque.com',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Las páginas privadas para agencias no se publican en el sitemap.
      filter: (page) => !page.includes('/para/') && !page.includes('/recursos'),
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-US' } },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
