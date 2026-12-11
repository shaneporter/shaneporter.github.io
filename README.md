# shaneporter.dev

The personal site of Shane Porter: a static [Astro](https://astro.build) site with Tailwind, served at
[www.shaneporter.dev](https://www.shaneporter.dev) from GitHub Pages.

## Running it

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check (astro check), then build to dist/
npm run preview  # serve the built site
```

Pull requests run the build; merging to `main` deploys to GitHub Pages.

## Where things live

- `src/data/site.ts` holds nearly all of the content: the intro, work, apps, eras timeline, experience,
  certifications and clients. Edit this first.
- `src/data/llms.ts` builds `/llms.txt` from that same data, so humans and agents always read the same facts.
- `src/pages/` has the home page, `/apps` and the app pages under `apps/` (`[app].astro`, Clausy's own page
  `clausy.astro`, and Sunturn's own pages in `sunturn/`), `/accessibility`, the 404 page, and pages that forward old addresses (`[...moved].astro`).
- `src/scripts/home.ts` runs the home page's "builds itself" animation and the small interactions.
- `src/styles/` has the theme tokens (light and dark) in `global.css` and the page styles in `home.css`.
- `src/data/pixel-icons.ts` has the timeline's pixel-art icons, drawn as text grids.

## Accessibility

The site aims for WCAG 2.2 AA; see `/accessibility`. If you change a page, re-check it, and update the statement's
"Last checked" date.
