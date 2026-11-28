# bhumitrohilla.in

Personal portfolio. Vite + React + TypeScript + Tailwind, prerendered to static HTML.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:8080
```

## Build

```sh
pnpm build
```

`build` runs three steps:

1. `vite build`: the client bundle in `dist/`.
2. `vite build --ssr src/entry-server.tsx`: a server bundle used only for prerendering.
3. `node scripts/prerender.mjs`: renders every route to static HTML with its own title, description,
   canonical, Open Graph and Twitter tags (plus JSON-LD on `/`), writes `dist/404.html` and `dist/sitemap.xml`.

Output layout: `/` → `index.html`, `/projects` → `projects.html` (and so on), unknown URLs → `404.html`.
Cloudflare Pages and Netlify serve `projects.html` at `/projects` and return `404.html` with a real 404 status.
Don't add an SPA fallback rule (`/* /index.html 200`): it would turn every missing page into a 200.

Each prerendered page is stamped with `data-route`, and `src/main.tsx` hydrates only when that matches the URL.
If a host serves the wrong file, the page renders client-side instead of throwing a hydration error.

`pnpm preview` serves `dist/` the same way production does (route `.html` files, real 404s).

## Editing content

- Copy lives in `src/data/` (`projects.ts`, `experience.ts`, `skills.ts`) and `src/data/site.ts` (links, per-page meta).
- Routes: add the route to `src/AppRoutes.tsx` **and** `pageMeta` in `src/data/site.ts` so it's prerendered and in the sitemap.

## Design

The UI follows the "Version 2 — personal" page of the Claude Design canvas. Light mode only.
Colours are CSS variables in `src/index.css`, mapped to Tailwind names (`paper`, `ink`, `body`, `muted`,
`rule`, `highlight`, `amber-text`) in `tailwind.config.ts`. Fonts (self-hosted in `public/fonts/`):
Bricolage Grotesque for headings, Inter for body, JetBrains Mono for labels, Caveat for handwritten notes.
`.mark` is the yellow marker behind key words; `.note` is a handwritten note.

The four project animations live in `src/components/illustrations/`. Each loops through numbered steps on a
timer that only runs while it is on screen, and shows its final frame under `prefers-reduced-motion`.

## Link preview image

`public/og-image.png` (1200×630) is generated from `scripts/og-image.html`:

```sh
pnpm og-image   # needs Chromium; set CHROME_BIN if it isn't on PATH as `chromium`
```
