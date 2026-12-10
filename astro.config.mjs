import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Astro Configuration — Static-first with React Client Islands
 *
 * - output: 'static' (default in Astro 5; do NOT use obsolete 'hybrid')
 * - Tailwind CSS v4 is integrated via @tailwindcss/vite
 * - Deploys directly to Vercel CDN without requiring an SSR adapter
 */
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://your-domain.vercel.app',
  output: 'static',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
