# robinguan.com

My personal site: what I'm building now and selected past work. Built with [Astro](https://astro.build) in the same dark "terminal night" look as [tinytools](https://tinytinytools.netlify.app).

## Develop

Needs Node 22.23 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve dist/
```

## Editing content

- Projects, links and contact details live in `src/data/site.ts`. Add a project by adding an entry with a screenshot in `src/assets/projects/`. Astro resizes and converts screenshots to WebP at build time.
- The page is `src/pages/index.astro`, the header and footer are in `src/layouts/Base.astro`, and shared styles are in `src/styles/global.css`.

Deploys to Netlify from `master` (see `netlify.toml`).
