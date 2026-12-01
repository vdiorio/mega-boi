import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: trocar pelo domínio real. Canonical, sitemap, robots.txt e llms.txt saem daqui.
  // No GitHub Pages o workflow define SITE e BASE (ver .github/workflows/pages.yml).
  site: process.env.SITE ?? 'https://seudominio.com.br',
  base: process.env.BASE ?? '/',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
