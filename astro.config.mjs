// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dirección gratuita de Cloudflare Pages. Si algún día compras un dominio, cámbiala aquí y en public/robots.txt.
export default defineConfig({
  site: 'https://ikerroque.pages.dev',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Las páginas privadas para agencias no se publican en el sitemap.
      filter: (page) => !page.includes('/para/'),
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-US' } },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
