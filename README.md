# Portfolio // Yanis Amani

Personal portfolio at [yanis-amani.ch](https://yanis-amani.ch).

## Stack

- **Astro 7**: static site generation
- **Vanilla CSS**: no frameworks, tokens in `src/styles/tokens.css`, Archivo self-hosted through Fontsource
- **Cloudflare Pages**: static hosting of `./dist/`, configured in `wrangler.jsonc`

## Features

- English and French versions, with hreflang links between them
- Four case studies, with their data in `src/data/portfolio.ts` and their text in `src/components/projects/`
- Scroll-linked motion in CSS only; browsers without view timelines and visitors who prefer reduced motion get the final state
- SEO: canonical URLs, hreflang, JSON-LD (ProfilePage, Person, WebSite, ItemList, one entry per project), sitemap, one OG image per project, robots.txt
- Light and dark themes that follow the OS, with a button in the footer to switch
- Static output, with small client scripts for page transitions, the hero window, the copy button and the theme button

## Commands

| Command | Action |
| :------ | :----- |
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview production build locally |

## Deploy

Cloudflare Pages builds from the Git repository on every push to `main`: build command `npm run build`, output directory `dist`.

`npm run deploy` publishes from a local machine instead, after `npx wrangler login`.

`build.format: "file"` in `astro.config.mjs` is required: it makes Pages serve `/fr` rather than redirect to `/fr/`, which keeps URLs equal to the canonicals.

`server.js` only applies to the previous Infomaniak Node.js deployment and does not run on Cloudflare Pages.
