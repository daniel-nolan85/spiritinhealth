// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Set this to the real domain once one is chosen, e.g. 'https://spiritinhealth.com'
  // site: 'https://example.com',
  integrations: [mdx()],
});
