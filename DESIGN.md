# Environmental Management Laboratory - design and build guide

This is a **design sample** for a university lab website. Every person, project, publication, e-mail address and figure on the site is a placeholder. The site is built with **Tailwind CSS 4** and plain HTML.

Everyone who writes for this site - human or agent - reads this file first and follows it exactly. Design decisions are already made here; do not introduce new colours, fonts, components or layout patterns.

---

## 0. Rules for builders

1. Write only the files your task assigns to you. Never create, edit or delete another file.
2. Use only the tokens and components in sections 3 to 7. No inline `style=""`, no `<style>` or `<script>` blocks, no CDN or external resources, no stock-photo URLs.
3. Page fragments contain content only. Start with the front-matter comment, then one `<main id="main">`. Never write `<html>`, `<head>`, `<body>`, header, footer or navigation.
4. Exactly one `<h1>` per page. Heading levels never skip (`h1`, then `h2`, then `h3`).
5. Every `<img>` has a descriptive `alt`, or `alt=""` when it is purely decorative. Links have descriptive text (never "click here"). Icon-only buttons have `aria-label`.
6. Smallest text is 14px (`text-small`). Never use `text-xs` or `text-sm`.
7. Green and navy belong to the lab logo. Never use them for text, buttons, icons or backgrounds.
8. Content must not overflow horizontally at 390px width.
9. Sample content: real, specific, plausible, plain English. No lorem ipsum, "TBD", empty strings or bracketed placeholders. Short paragraphs of two or three sentences. No hype.
10. Link targets must be one of the existing files listed in section 2, an anchor that exists in the same fragment, or `#`.
11. When finished, reply with one line per file written: path, size in bytes, one short sentence. Nothing else.

---

## 1. Stack and how a page is assembled

- `src/site.css` - Tailwind entry with all tokens and components. Do not edit.
- `src/layout.html` - page shell (head, skip link, notice, header, footer). Do not edit.
- `src/pages/*.html` - hand-written page fragments. Each is wrapped by the layout at build time.
- `src/data/*.mjs` - sample content as ES modules.
- `src/render/*.mjs` - functions that turn data into page bodies.
- `build.mjs` - assembles every page into the project root (`index.html`, `research.html`, ...).
- `npm run dev` - rebuilds on change, watches Tailwind, serves the site locally.

**Front matter** - first thing in a page fragment:

```html
<!--page
title: Join the lab
description: Open positions for PhD applicants, postdocs and master's students, and how to apply.
nav: join
-->
<main id="main">
  ...
</main>
```

`title` is shown as `<title>J… · Environmental Management Laboratory</title>`. `nav` is the section whose link is highlighted: `research`, `publications`, `people`, `achievements`, `news`, `join`, `about`, or `none`.

**Placeholders** the build replaces inside any fragment:

| Placeholder | Becomes |
|---|---|
| `{{count:projects}}` `{{count:people}}` `{{count:publications}}` `{{count:news}}` | a number |
| `{{partial:latest-publications}}` | the three most recent publications as cards |
| `{{partial:latest-news}}` | the three most recent news items as cards |
| `{{partial:people-preview}}` | six member portraits with names |
| `{{partial:theme-cards}}` | the four research themes as cards linking to `research.html#theme-<id>` |
| `{{partial:featured-projects}}` | three project cards with covers (city-air, water-reuse, land-change) |

## 2. Files that exist (the only link targets)

`index.html` · `research.html` · `publications.html` · `people.html` · `achievements.html` · `news.html` · `join.html` · `about.html` · `style.html`
Plus generated detail pages: `project-<id>.html`, `person-<id>.html`, `news-<id>.html`.

Images (all WebP, illustrations in the site palette):

| Purpose | Path | Size |
|---|---|---|
| Lab logo (transparent background) | `assets/img/logo.png` | 360×360 |
| Hero panorama: river valley, forest, farmland, city | `assets/img/hero.webp` (+ `hero-672.webp`) | 1344×756 |
| Laboratory interior | `assets/img/lab.webp` (+ `lab-672.webp`) | 1344×756 |
| Project covers | `assets/img/covers/<name>-1344.webp`, `assets/img/covers/<name>-672.webp` | 1344×756, 672×378 |
| Member portraits | `assets/img/people/p01.webp` … `p12.webp` | 288×288 |

Cover names: `air` (city skyline with rooftop air sensors) · `carbon` (city with solar roofs and a forest, balanced by a scale) · `water` (wastewater treatment plant and river) · `materials` (recycling hall with a looping arrow of objects) · `land` (satellite scanning farmland) · `tools` (factory, wind turbine and bus joined by a life-cycle loop).

---

## 3. Colour - Wada Sanzo, *Haishoku Sōkan* (1933), combination 296

The logo is a navy globe with bright-green continents. It reads best on warm, light, low-chroma paper, where it is the only cool, vivid object on the page. That is the whole logic of this palette: **everything else on the site is warm and quiet so the logo stands out.**

| Tailwind token | Hex | Wada colour | Used for |
|---|---|---|---|
| `paper` | `#F5ECC2` | Sulphur Yellow | page background; the field the logo always sits on |
| `paper-lift` | `#FBF6E1` | Sulphur Yellow, lightened | cards, raised surfaces |
| `paper-deep` | `#EADCA6` | Sulphur Yellow, deepened | footer, notice bar |
| `salmon` | `#D8A37B` | Ochraceous Salmon | accent marks, highlights, underlines, decorative fills |
| `salmon-soft` | `#EBD2B4` | Ochraceous Salmon + Sulphur Yellow | tags, active navigation, soft highlights |
| `umber` | `#71502F` | Pale Raw Umber | secondary text, labels, links, focus ring |
| `ink` | `#34454C` | Slate Color | body text, headings, primary button |
| `ink-soft` | `#52636A` | Slate Color + Sulphur Yellow | muted text (class `muted`) |
| `rule`, `rule-strong` | `#D9CBA0`, `#BFAE80` | tints | hairlines, card borders |
| `edge` | `#9B805E` | Pale Raw Umber + Sulphur Yellow | form field borders (3:1) |
| `leaf`, `navy` | `#62B24C`, `#1B3F7A` | - | **logo only - do not use** |

Contrast (WCAG AA): ink on paper 8.4:1 · umber on paper 6.1:1 · muted on paper 5.3:1 · paper on ink 8.4:1 · ink on salmon-soft 6.9:1. Never put small text on solid `salmon` (4.5:1); use `paper` text on `ink` or `umber` instead.

**The logo never sits on a dark, green or strongly coloured background.** If a logo must overlap an image, put it inside a `.logo-plate` so it always rests on paper.

## 4. Typography

| Class | Size / line-height | Face | Use |
|---|---|---|---|
| `text-h1` | 44 → 76px / 1.04 | Fraunces 400 | one per page; max 18 characters per line |
| `text-h2` | 32 → 48px / 1.12 | Fraunces 400 | section headings |
| `text-h3` | 22 → 26px / 1.25 | Fraunces 500 | card and sub-section headings |
| `text-h4` | 18px / 1.4 | Fraunces 500 | small headings inside prose |
| `text-lede` (`.lede`) | 21px / 1.55 | Figtree 400, umber | the sentence under a heading |
| `text-body` | 18px / 1.75 | Figtree 400 | default body text |
| `text-small` | 14px / 1.6 | Figtree | captions, dates, tags - the minimum size |
| `.eyebrow` | 14px, caps, 0.12em | Figtree 600, umber | section label with a small salmon square |

Body copy is limited to 66 characters (`measure`, or `.prose`). Lede text to 52 characters (`measure-sm`).

## 5. Layout and spacing

| Class | Effect |
|---|---|
| `.wrap` | centred column, max 1200px, side padding 20 / 32 / 48px |
| `.section` | 80px vertical padding (112px from 768px) - the normal gap between page sections |
| `.section-sm` | 56px (80px) - tighter sections, lists |
| `.page-hero` | title block at the top of an inner page: hairline below, 56 / 80px padding |
| `.measure` / `.measure-sm` | 66ch / 52ch text width |

Grids (always `gap-6` to `gap-10`): `grid gap-6 md:grid-cols-2` (two-up), `grid gap-6 md:grid-cols-2 xl:grid-cols-3` (cards), `grid gap-6 md:grid-cols-2 xl:grid-cols-4` (themes, stats). Two-column article: `grid gap-12 lg:grid-cols-[minmax(0,66ch)_minmax(16rem,1fr)]`.

Useful utilities: `aspect-[16/9]`, `object-cover`, `rounded-card`, `border border-rule`, `divide-y divide-rule`, `sticky top-28 self-start`, `sr-only`, `muted`, `tabular-nums`, `font-semibold`, `italic`, `mt-6`, `gap-4`, `flex flex-wrap items-center gap-3`.

## 6. Components

```html
<p class="eyebrow">Research</p>
<h1 class="text-h1 mt-6 max-w-[18ch]">Heading</h1>
<p class="lede mt-6 measure-sm">One sentence that says what this page is for.</p>

<a class="btn btn-primary" href="research.html">Explore our research</a>
<a class="btn btn-secondary" href="join.html">Join the lab</a>
<a class="btn btn-ghost" href="about.html">About the lab</a>
<a class="link-arrow" href="people.html">Meet the team</a>
<a class="textlink" href="news.html">Read more</a>

<div class="card card-pad">…</div>                 <!-- card with padding -->
<a class="card card-hover flex flex-col overflow-hidden" href="…">…</a>   <!-- clickable card -->
<span class="tag">Air &amp; Climate</span>
<span class="tag tag-outline">2026</span>
<figure class="rounded-card border border-rule overflow-hidden">
  <img class="aspect-[16/9] w-full object-cover" src="…" alt="…">
</figure>
<span class="logo-plate size-36"><img src="assets/img/logo.png" width="360" height="360" alt=""></span>

<div class="prose">…long-form text with h2, h3, p, ul, ol, blockquote…</div>

<p class="stat-num">{{count:people}}</p><p class="stat-label">Members</p>

<label class="text-small font-semibold text-umber" for="name">Full name</label>
<input class="field w-full" id="name" type="text" autocomplete="name">
```

- Section header used above most grids: `<div class="section-head"><div><p class="eyebrow">Research</p><h2 class="text-h2">Heading</h2></div><a class="link-arrow" href="research.html">All projects</a></div>` (eyebrow, heading on the left, one link on the right; stacks on phones).
- `.card` = light surface, hairline border, soft shadow, 20px radius. `.card-pad` = 24 / 32px padding. `.card-hover` = lifts on hover (for links only).
- `.btn` = pill, 48px tall, semibold. Primary is ink with paper text; secondary is outlined; ghost is text on hover-tinted salmon.
- `.link-arrow` adds a small arrow that slides on hover. Use for "see all" links.
- `.tag` = small pill in salmon-soft; `tag-outline` for neutral variants (status, year).
- `.reveal` = fades up when scrolled into view (JavaScript adds `.in`). Add to cards and figures, at most a few per section. Never on headings or on the hero.
- Details/summary (FAQ, BibTeX): `<details class="group border-t border-rule py-5"><summary class="text-base font-semibold text-ink">Question</summary><div class="prose mt-4">…</div></details>`.
- Tables: `<table class="table">` with `<th>` labels and `<td>`; numbers right-aligned with `class="num"`.

## 7. What not to use

`text-xs`, `text-sm`, `font-serif`/`font-sans` overrides on text, any default Tailwind colour (`slate-800`, `green-500`, `amber-100`, `white`, `black`), any hex colour, gradients, shadows other than `shadow-card`/`shadow-lift`, uppercase on anything longer than a label, centred paragraphs of body text.

---

## 8. Fixed sample content (keep identical in every file)

**The lab.** Environmental Management Laboratory, Department of Environmental Engineering, Sample University. Founded 2018. Mission: *We measure, model and manage how cities and industries use air, water, land and materials, and turn that evidence into tools people can act on.* E-mail `eml@example.edu`.

**Research themes** (ids are used everywhere): `air` = Air & Climate · `water` = Water & Watersheds · `materials` = Materials & Circularity · `land` = Land & Ecosystems.

**Projects** (id, title, theme, cover, period, status):

| id | title | theme | cover | period | status |
|---|---|---|---|---|---|
| `city-air` | Breathable streets: a low-cost sensor network for city air quality | air | air | 2023 - present | Ongoing |
| `city-carbon` | Carbon budgets that cities can actually keep | air | carbon | 2021 - present | Ongoing |
| `water-reuse` | Closing the loop: recovering water and nutrients from wastewater | water | water | 2022 - present | Ongoing |
| `material-flows` | Mapping urban material flows for a circular city | materials | materials | 2024 - present | Ongoing |
| `lca-tools` | Life-cycle assessment of emerging energy technologies | materials | tools | 2020 - present | Ongoing |
| `land-change` | Watching the frontier: satellite monitoring of land-use change | land | land | 2019 - 2023 | Completed |

**People** (id, name, group, role, portrait). These twelve names, ids and portraits are fixed; everything else about them is yours to write.

| id | name | group | role | portrait |
|---|---|---|---|---|
| `nadia-rahal` | Prof. Nadia Rahal | pi | Principal Investigator | p01 |
| `kenji-watanabe` | Dr. Kenji Watanabe | staff | Senior Research Scientist | p04 |
| `peter-lindgren` | Peter Lindgren | staff | Laboratory and Field Manager | p09 |
| `sofia-marino` | Dr. Sofia Marino | postdoc | Postdoctoral researcher | p03 |
| `adaeze-okonkwo` | Dr. Adaeze Okonkwo | postdoc | Postdoctoral researcher | p06 |
| `kwame-mensah` | Kwame Mensah | phd | PhD candidate | p02 |
| `camila-rojas` | Camila Rojas | phd | PhD candidate | p05 |
| `mei-lin-chen` | Mei-Lin Chen | phd | PhD candidate | p07 |
| `arjun-mehta` | Arjun Mehta | phd | PhD candidate | p08 |
| `ximena-quispe` | Ximena Quispe | phd | PhD candidate | p11 |
| `hana-sato` | Hana Sato | msc | Master's student | p10 |
| `amara-diallo` | Amara Diallo | msc | Master's student | p12 |

Portrait path = `assets/img/people/<portrait>.webp`.

## 9. Data module schemas

Write these as `export const <name> = [...]` in plain ES modules. Double-quoted strings, valid JavaScript, no comments inside arrays, no trailing commas after the last item.

### `src/data/people.mjs`

```js
export const people = [{
  id: "nadia-rahal",            // from the table in section 8
  name: "Prof. Nadia Rahal",    // exactly as in the table
  role: "Principal Investigator",
  group: "pi",                  // pi | staff | postdoc | phd | msc
  title: "Associate Professor of Environmental Engineering",
  focus: "Urban carbon accounting and low-cost air sensing",   // one line
  portrait: "assets/img/people/p01.webp",
  joined: "2018",               // year they joined the lab
  email: "n.rahal@example.edu",
  bio: "Three or four sentences: what they work on, how they got here, what they enjoy.",
  links: [{ label: "Google Scholar", url: "#" }],   // zero to three items
  education: ["PhD, Environmental Engineering, Sample University, 2015"],
  projects: ["city-air", "city-carbon"]            // ids from section 8
}];
export const groups = [
  { id: "pi", name: "Principal investigator" },
  { id: "staff", name: "Research staff" },
  { id: "postdoc", name: "Postdoctoral researchers" },
  { id: "phd", name: "PhD students" },
  { id: "msc", name: "Master's students" }
];
export const alumni = [
  { name: "Dr. Lucas Meyer", role: "Water scientist at a regional utility", period: "2019 - 2023" }   // six items
];
```

### `src/data/publications.mjs`

```js
export const publications = [{
  year: 2026,
  authors: "Rahal, N.; Marino, S.; Lindgren, P.",   // "Surname, I.;" separated, lab members' surnames spelled as in section 8
  title: "Title of the paper in sentence case",
  venue: "Environmental Science & Technology",
  volume: "60", issue: "4", pages: "1120 - 1131",  // "" when not applicable
  doi: "",                                          // always "" (no invented identifiers)
  type: "journal",                                  // journal | conference | chapter | thesis | report
  topic: "air",                                     // air | water | materials | land
  project: "city-air"                               // id from section 8
}];
```

Write **16** publications, years 2021 to 2026, at least two per project, a mix of types (at least ten journal articles, three conference papers, one chapter, one report or thesis). Use real, well-known journals and conferences in the field. Titles must read like real titles.

### `src/data/projects.mjs`

```js
export const themes = [{ id: "air", name: "Air & Climate", blurb: "One sentence (about 20 words) on what the theme covers." }];
export const researchIntro = {
  heading: "Up to about 80 characters, with one idea.",
  lede: "One or two sentences, about 35 words."
};
export const projects = [{
  id: "city-air",                 // from the table in section 8
  theme: "air",
  title: "…",                     // exactly as in the table
  status: "Ongoing", period: "2023 - present",
  cover: "air",                   // cover name from section 2 (no path, no extension)
  coverAlt: "One sentence describing the illustration for screen readers.",
  summary: "Two sentences, about 40 words, for the card.",
  overview: "About 90 words: the problem, why it matters, what the project does.",
  approach: ["Three bullets, one sentence each, on methods."],
  findings: ["Three bullets, one or two sentences each, with a concrete sample number."],
  team: ["nadia-rahal", "sofia-marino", "peter-lindgren"],   // 3 to 5 ids from section 8
  collaborators: "One sentence naming sample partner organisations.",
  funding: "One sentence: sample funder and grant name."
}];
```

`team` must always include the principal investigator (`nadia-rahal`) unless she is not involved.

### `src/data/news.mjs`

```js
export const posts = [{
  id: "sensor-network-goes-live",     // slug
  date: "2026-11-18",                 // YYYY-MM-DD
  title: "A headline of at most 70 characters",
  excerpt: "One sentence, about 25 words.",
  image: "air",                       // cover name from section 2, or null
  tag: "Project",                     // Project | Award | People | Event | Outreach
  body: [                             // six to ten strings, newest last
    "A paragraph of two or three sentences.",
    "## A subheading",
    "Another paragraph."
  ]
}];
```

Write **6** posts dated between March 2026 and December 2026; two of them with `image: null`.

### `src/data/achievements.mjs`

```js
export const awards = [{ year: 2026, title: "Name of the award", by: "Awarding body", who: "Recipients from section 8" }];           // 6 items
export const grants = [{ period: "2024 - 2027", title: "Grant title", funder: "Sample funding agency", role: "Lead", amount: "$480,000" }]; // 5 items
export const media = [{ date: "2026-09-02", outlet: "Outlet name", title: "Headline", url: "" }];                                     // 5 items
export const milestones = [{ year: 2018, text: "One sentence." }];                                                                   // 8 items, 2018 to 2026
```

---

## 10. Render templates contract (`src/render/`)

A render module exports pure functions. Each returns `{ title, description, body }`, where `body` is one complete `<main id="main">…</main>` string built from the components above. Import the helpers with `import { esc } from "./html.mjs"`; `esc(value)` escapes text for HTML.

| Module | Functions | Written by |
|---|---|---|
| `html.mjs` | `esc`, `list`, `themeOf` | orchestrator |
| `pages-a.mjs` | `renderResearch`, `renderProject`, `renderPublications`, `renderPeople`, `renderPerson`, `partialLatestPublications`, `partialLatestNews`, `partialPeoplePreview`, `partialThemeCards`, `partialFeaturedProjects` | orchestrator |
| `pages-b.mjs` | `renderAchievements`, `renderNews`, `renderArticle` | builder |
