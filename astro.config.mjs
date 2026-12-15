// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://marijnbent.nl',

  adapter: node({ mode: 'standalone' }),

  fonts: [
    {
      provider: fontProviders.google(),
      name: 'DM Sans',
      cssVariable: '--font-sans',
      weights: ['400 800'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif']
    },
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-display',
      weights: ['400 800'],
      styles: ['normal'],
      fallbacks: ['Georgia', 'serif']
    }
  ],

  integrations: [
    sitemap({ customSitemaps: ['https://marijnbent.nl/sitemap-gidsen.xml'] }),
    {
      name: 'sitehub-preview',
      hooks: {
        'astro:config:setup': ({ injectRoute }) =>
          injectRoute({ pattern: '/_sitehub/preview/[token]', entrypoint: './src/preview.astro', prerender: false })
      }
    }
  ]
});
