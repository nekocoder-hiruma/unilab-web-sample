# Environmental Management Laboratory - sample website

A design sample for a university lab website, built with **Tailwind CSS 4** and plain HTML. There is no framework and no database: every page is a static file.

Everything on the site is a placeholder. The people, projects, publications, awards and contact details are sample content, and the illustrations and portraits are generated images. Replace them with the lab's own material.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open <http://127.0.0.1:4173/>. If that port is busy the next free one is used and printed in the terminal. The dev server rebuilds the pages and recompiles the stylesheet whenever anything in `src/` changes. Stop it with `Ctrl+C`.

The built pages also open directly: double-click `index.html`. No server is needed to look at them.

```bash
npm run build      # production build: pages + minified stylesheet
```

## Live preview

The site is published with GitHub Pages from the `main` branch of this repository:

**https://nekocoder-hiruma.github.io/unilab-web-sample/**

GitHub Pages serves the repository root, so the built pages are committed alongside the source. The empty `.nojekyll` file stops GitHub Pages from running Jekyll over the site.

To publish a change:

1. `npm run build`
2. Commit everything, including the rebuilt `.html` files.
3. `git push`

GitHub Pages rebuilds the site within a minute or two.

If the address does not answer, Pages has not been switched on for the repository yet. In the repository: Settings, Pages, then under "Build and deployment" choose Source "Deploy from a branch", branch `main`, folder `/ (root)`, and save.

## Put it somewhere else

`npm run build` leaves a complete static site in this folder: the `.html` files, `publications.bib` and `assets/`. Upload those to any static host. Nothing else is needed - not `src/`, not `node_modules/`. Cloudflare Workers with static assets (or Pages) serves this folder as it is.

## The pages

| Page | File | Made from |
|---|---|---|
| Home | `index.html` | `src/pages/index.html` |
| Research and projects | `research.html`, `project-<id>.html` | `src/data/projects.mjs` |
| Publications | `publications.html`, `publications.bib` | `src/data/publications.mjs` |
| People | `people.html`, `person-<id>.html` | `src/data/people.mjs` |
| Achievements | `achievements.html` | `src/data/achievements.mjs` |
| News | `news.html`, `news-<id>.html` | `src/data/news.mjs` |
| Join us | `join.html` | `src/pages/join.html` |
| About and contact | `about.html` | `src/pages/about.html` |
| Design notes | `style.html` | `src/pages/style.html` |

## How the folder is organised

```
src/site.css        design tokens and components (the single place colours and type are defined)
src/layout.html     the page shell: head, skip link, notice, header, footer
src/partials/       header, footer and notice
src/pages/          hand-written pages
src/data/           sample content, one file per kind of content
src/render/         templates that turn the data into pages
build.mjs           assembles every page into this folder and checks links, anchors and alt text
dev.mjs             the dev server
DESIGN.md           the design system and the rules for anyone editing the site
assets/             fonts, images, compiled stylesheet, page behaviour
```

## Editing content

- **A person**: add an object to `people` in `src/data/people.mjs` and a portrait to `assets/img/people/`. The profile page is generated.
- **A publication**: add an object in `src/data/publications.mjs`. The list, the BibTeX pop-ups and `publications.bib` are generated.
- **A project**: add an object in `src/data/projects.mjs`. The card and the project page are generated.
- **News, awards, grants**: `src/data/news.mjs`, `src/data/achievements.mjs`.
- **Wording on Home, About, Join**: edit the file in `src/pages/`.
- **A colour or a font size**: change the tokens at the top of `src/site.css`.

`node build.mjs` prints a warning for a broken link, a missing anchor, an image without alt text, a skipped heading level or a colour outside the palette.

## The design in brief

- **Colour** comes from Wada Sanzo's *Haishoku Sokan* (from 1933), combination 296: Sulphur Yellow `#F5ECC2` (paper), Ochraceous Salmon `#D8A37B` (accent), Pale Raw Umber `#71502F` (secondary text) and Slate Color `#34454C` (ink).
- **The logo** is a navy globe with green continents. The interface never uses green or navy, and the logo always rests on the light paper, so it is the most vivid thing on every page.
- **Type** is 18px on a 1.75 line height, never wider than 66 characters, and never smaller than 14px. Headings are set in Fraunces, text in Figtree.

The "Design notes" page on the site shows all of this with swatches.

## Credits

- Typefaces: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Figtree](https://fonts.google.com/specimen/Figtree), self-hosted under the SIL Open Font License 1.1.
- Colour reference: [Wada Sanzo Colors](https://www.wada-sanzo-colors.com/), combination [296](https://www.wada-sanzo-colors.com/combination/classic/296).
- Illustrations and portraits: generated for this sample.

## For ZCode users

`.zcode/agents/` holds two optional subagent definitions used to build this site with several agents at once: `eml-builder` (GLM 5.3) for design-sensitive pages and `eml-builder-flash` (GLM 5.3 Flash) for data and simpler pages. They are available from the start of the next session in this project. The folder can be deleted without affecting the site.
