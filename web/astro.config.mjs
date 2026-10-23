// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://geniez.co',
  adapter: cloudflare({ imageService: 'compile' }),
  // La web no usa sesiones: así no se crea un KV innecesario en Cloudflare.
  session: false,

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },

  // /soluciones se sirve como soluciones.html: URLs limpias y sin barra final, igual que en Cloudflare.
  build: { format: 'file' },
  trailingSlash: 'never',

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/identidad') && !page.includes('/404'),
    }),
  ],
});