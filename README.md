# philipbeadle.life

Philip Beadle's site: AI agents for the energy system.

Built with Astro + Tailwind. Single static page; deploys anywhere (Vercel, Netlify, Cloudflare Pages, Holo Pages once available).

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # outputs to ./dist
npm run preview      # preview the built site locally
```

## Deploy

Static site — `dist/` is the deployable artefact. Default Astro config; no platform-specific tweaks needed.

## Editing content

Shared links, captions and data credits are in [`src/data/site.ts`](src/data/site.ts); keep the credits word for word. Page content lives in [`src/pages/index.astro`](src/pages/index.astro) and the section components under [`src/components/`](src/components/). The design tokens (colours, fonts, spacing) live in [`tailwind.config.cjs`](tailwind.config.cjs).

## Presentation mode

`/present` is a short, full-screen version for screen sharing: arrow keys or space to move, F for full screen, Esc to leave. Its slides are in `src/components/deck/`, separate from the main page's words.
