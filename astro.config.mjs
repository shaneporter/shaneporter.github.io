import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import critters from 'astro-critters';
import sitemap from '@astrojs/sitemap';
import { moved } from './src/data/moved.ts';

const movedPaths = Object.keys(moved);

// https://astro.build/config
export default defineConfig({
  // The sitemap picks up every page as it's added; the 404 page and the pages that only forward to a page's
  // new address (src/data/moved.ts) are left out.
  integrations: [
    tailwind(),
    // Inline each page's critical CSS. Critters can't match view-transition pseudo-elements against the page, so
    // they're allowed through explicitly: Sunturn's page crossfade needs them before its stylesheet loads.
    critters({ Critters: { allowRules: [/^::view-transition/] } }),
    sitemap({ filter: (page) => !page.includes('/404') && !movedPaths.some((p) => page === `https://www.shaneporter.dev${p}/`) }),
  ],
  site: 'https://www.shaneporter.dev',
});
