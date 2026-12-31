import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vercel sets this at build time. Set SITE_URL yourself for a custom domain.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (host ? `https://${host}` : '');

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => {
        const out = html.replaceAll('%SITE%', site);
        // Without a known address, leave out the tags that need one.
        return site ? out : out.replace(/.*data-needs-site.*\n/g, '');
      },
    },
  ],
});
