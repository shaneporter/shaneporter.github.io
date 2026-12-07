import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import critters from 'astro-critters';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The sitemap picks up every page as it's added; the 404 page is left out.
  integrations: [tailwind(), critters(), sitemap({ filter: (page) => !page.includes('/404') })],
  site: 'https://www.shaneporter.dev',
});
