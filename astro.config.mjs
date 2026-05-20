// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://mayba-desinfecciones.com',
  integrations: [sitemap(), react()],
  vite: {
    plugins: [await import('@tailwindcss/vite')],
  },
});