import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// BASE_PATH lets the preview run under a sub-path, e.g. /spiritinhealth on GitHub Pages.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  integrations: [mdx()],
});
