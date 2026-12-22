// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Used for canonical URLs, Open Graph, sitemap and robots.txt.
  site: 'https://highlevelhvac.com',
  // Cloudflare serves /path/index.html at /path/, so every URL ends with a slash.
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Downloaded at build time and served from our own domain.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif']
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['200 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif']
    }
  ]
});
