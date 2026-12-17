/* Pages generated from the data modules: research, projects, publications, people.
   Each render function returns { title, description, body } with a complete <main>. */

import { esc, list, themeOf, fmtDate, newest, byYear, coverPicture } from "./html.mjs";

const SITE = "Environmental Management Laboratory";

/* ---------------------------------------------------------------- helpers */

function breadcrumb(items) {
  const parts = items.map((item) =>
    item.href
      ? `<li><a class="textlink" href="${item.href}">${esc(item.label)}</a></li>`
      : `<li aria-current="page">${esc(item.label)}</li>`
  );
  return `<nav class="wrap pt-8" aria-label="Breadcrumb"><ol class="flex flex-wrap items-center gap-2 text-small text-umber">${parts.join(
    '<li aria-hidden="true">/</li>'
  )}</ol></nav>`;
}

function personById(people, id) {
  return (people || []).find((person) => person.id === id) || null;
}

function surname(person) {
  return person.name.replace(/^(Prof\.|Dr\.)\s+/i, "").trim().split(/\s+/).pop();
}

/** Name without an honorific, for compact lists. */
function shortName(person) {
  return person.name.replace(/^(Prof\.|Dr\.)\s+/i, "").trim();
}

const TYPE_LABEL = { journal: "Journal article", conference: "Conference paper", chapter: "Book chapter", thesis: "Thesis", report: "Report" };

function pubAuthors(publication, people) {
  const names = (people || []).map(surname);
  return String(publication.authors || "")
    .split(";")
    .map((author) => author.trim())
    .filter(Boolean)
    .map((author) => {
      const isMember = names.some((name) => new RegExp("\\b" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(author));
      return isMember ? `<strong class="font-semibold text-ink">${esc(author)}</strong>` : esc(author);
    })
    .join("; ");
}

function pubVenue(publication) {
  const bits = [publication.volume ? esc(publication.volume) : "", publication.issue ? "(" + esc(publication.issue) + ")" : ""].join("");
  const place = {
    journal: "",
    conference: "In: ",
    chapter: "In: ",
    thesis: "",
    report: "",
  }[publication.type] ?? "";
  const pages = publication.pages ? ", pp. " + esc(publication.pages) : "";
  return `<p class="mt-1 muted">${place}<cite class="italic">${esc(publication.venue)}</cite>${bits ? " " + bits : ""}${pages}</p>`;
}

/* ------------------------------------------------------------- project card */

export function projectCard(project, themes, { reveal = false, eager = false } = {}) {
  const theme = themeOf(themes, project.theme);
  return `<a class="card card-hover flex flex-col overflow-hidden no-underline${reveal ? " reveal" : ""}" href="project-${esc(project.id)}.html" data-filter-item="theme:${esc(project.theme)}">
  ${coverPicture(project.cover, project.coverAlt, { eager })}
  <div class="card-pad flex flex-1 flex-col gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <span class="tag">${esc(theme.name)}</span>
      <span class="text-small muted">${esc(project.period)}</span>
    </div>
    <h3 class="text-h3">${esc(project.title)}</h3>
    <p class="muted flex-1">${esc(project.summary)}</p>
    <span class="link-arrow">View project</span>
  </div>
</a>`;
}

/* ------------------------------------------------------------------ partials */

export function partialThemeCards({ themes, projects }) {
  return `<div class="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
${list(themes, (theme, index) => {
  const count = (projects || []).filter((project) => project.theme === theme.id).length;
  return `    <a class="card card-pad card-hover block no-underline reveal" href="research.html#theme-${esc(theme.id)}">
      <p class="eyebrow">0${index + 1}</p>
      <h3 class="text-h3 mt-5 xl:min-h-[2.5em]">${esc(theme.name)}</h3>
      <p class="mt-4 muted">${esc(theme.blurb)}</p>
      <p class="mt-6 text-small font-semibold text-umber">${count} project${count === 1 ? "" : "s"}</p>
    </a>`;
})}
  </div>`;
}

const FEATURED = ["city-air", "water-reuse", "land-change"];

export function partialFeaturedProjects({ projects, themes }) {
  const picked = FEATURED.map((id) => (projects || []).find((project) => project.id === id)).filter(Boolean);
  return `<div class="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
${list(picked, (project) => "    " + projectCard(project, themes, { reveal: true }))}
  </div>`;
}

export function partialLatestPublications({ publications }) {
  const picked = byYear(publications).slice(0, 3);
  return `<ol class="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
${list(picked, (publication) => `    <li class="card card-pad flex flex-col gap-3 reveal">
      <p class="text-small font-semibold text-umber">${esc(publication.year)} · ${esc(themeName(publication.topic))}</p>
      <p class="font-display text-xl leading-snug text-ink">${esc(publication.title)}</p>
      <p class="muted">${esc(publication.authors)}</p>
      <p class="mt-auto"><cite class="italic muted">${esc(publication.venue)}</cite></p>
    </li>`)}
  </ol>`;
}

function themeName(topic) {
  return (
    {
      air: "Air & Climate",
      water: "Water & Watersheds",
      materials: "Materials & Circularity",
      land: "Land & Ecosystems",
    }[topic] || topic
  );
}

export function partialLatestNews({ posts }) {
  const picked = newest(posts).slice(0, 3);
  return `<ol class="mt-12 grid gap-6 md:grid-cols-3">
${list(picked, (post) => `    <li>
      <a class="card card-hover card-pad flex h-full flex-col gap-4 no-underline reveal" href="news-${esc(post.id)}.html">
        <p class="text-small font-semibold text-umber tabular-nums">${fmtDate(post.date)} · ${esc(post.tag)}</p>
        <h3 class="text-h3">${esc(post.title)}</h3>
        <p class="muted flex-1">${esc(post.excerpt)}</p>
        <span class="link-arrow">Read more</span>
      </a>
    </li>`)}
  </ol>`;
}

export function partialPeoplePreview({ people }) {
  const picked = (people || []).slice(0, 6);
  return `<ul class="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
${list(picked, (person) => `    <li>
      <a class="group flex flex-col items-center gap-4 text-center no-underline" href="person-${esc(person.id)}.html">
        <span class="avatar transition-transform duration-300 group-hover:-translate-y-1"><img src="${esc(person.portrait)}" width="288" height="288" loading="lazy" alt="Illustrated portrait of ${esc(person.name)}"></span>
        <span class="block">
          <span class="block font-display text-lg leading-snug font-medium text-ink">${esc(shortName(person))}</span>
          <span class="block text-small muted">${esc(person.role)}</span>
        </span>
      </a>
    </li>`)}
  </ul>`;
}

/* ------------------------------------------------------------------ research */

export function renderResearch({ projects, themes, researchIntro, people }) {
  const themeCards = list(themes, (theme, index) => {
    const count = projects.filter((project) => project.theme === theme.id).length;
    return `      <div class="card card-pad flex flex-col" id="theme-${esc(theme.id)}">
        <p class="eyebrow">0${index + 1}</p>
        <h3 class="text-h3 mt-5 xl:min-h-[2.5em]">${esc(theme.name)}</h3>
        <p class="mt-4 muted flex-1">${esc(theme.blurb)}</p>
        <button type="button" class="link-arrow mt-6 self-start" data-filter-group="theme" data-filter="${esc(theme.id)}" aria-pressed="false" data-jump="#projects">See ${count} project${count === 1 ? "" : "s"}</button>
      </div>`;
  });
  const chips = list(
    [{ id: "all", name: "All themes" }, ...themes],
    (theme) =>
      `          <button type="button" class="chip" data-filter-group="theme" data-filter="${esc(theme.id)}" aria-pressed="${theme.id === "all"}">${esc(theme.name)}</button>`
  );
  const body = `<main id="main" data-filter-scope>
  <section class="page-hero">
    <div class="wrap">
      <p class="eyebrow">Research</p>
      <h1 class="text-h1 mt-6 max-w-[22ch]">${esc(researchIntro.heading)}</h1>
      <p class="lede mt-6 measure-sm">${esc(researchIntro.lede)}</p>
    </div>
  </section>

  <section class="section-sm" aria-labelledby="themes-h">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="eyebrow">Themes</p>
          <h2 id="themes-h" class="text-h2">Four ways into the same question</h2>
        </div>
        <p class="muted measure-sm">${projects.length} projects, run by a group of ${people.length} led by Prof. Nadia Rahal. Choose a theme to see its projects.</p>
      </div>
      <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
${themeCards}
      </div>
    </div>
  </section>

  <section class="section border-t border-rule" id="projects" aria-labelledby="projects-h">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="eyebrow">Projects</p>
          <h2 id="projects-h" class="text-h2">Current and recent projects</h2>
          <p class="mt-4 text-small font-semibold text-umber" data-filter-status aria-live="polite"></p>
        </div>
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by theme">
${chips}
        </div>
      </div>
      <div class="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
${list(projects, (project) => "        " + projectCard(project, themes))}
      </div>
      <p data-filter-empty hidden class="mt-10 rounded-card border-[1.5px] border-dashed border-edge p-8 text-center muted">No projects in this theme yet.</p>
    </div>
  </section>

  <section class="section-sm border-t border-rule">
    <div class="wrap grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div>
        <p class="eyebrow">Collaborate</p>
        <h2 class="text-h2 mt-4 max-w-[26ch]">Have a problem that needs measuring?</h2>
        <p class="mt-4 muted measure">We work with cities, utilities and companies that can share data and act on what we find.</p>
      </div>
      <div class="flex flex-wrap gap-4">
        <a class="btn btn-primary" href="about.html#contact">Get in touch</a>
        <a class="btn btn-secondary" href="join.html">Join as a researcher</a>
      </div>
    </div>
  </section>
</main>`;
  return { title: "Research", description: researchIntro.lede, body };
}

/* ------------------------------------------------------------------ project */

function bibEntry(publication) {
  const keyAuthor = String(publication.authors || "Anonymous").split(";")[0].trim();
  const firstWord = String(publication.title || "").replace(/^[^A-Za-z]+/, "").split(/\s+/)[0] || "untitled";
  const key = keyAuthor.replace(/[^A-Za-z]/g, "") + publication.year + firstWord.replace(/[^A-Za-z]/g, "").toLowerCase();
  const authors = String(publication.authors || "")
    .split(";")
    .map((author) => author.trim())
    .filter(Boolean)
    .join(" and ");
  const types = { journal: "article", conference: "inproceedings", chapter: "incollection", thesis: "phdthesis", report: "techreport" };
  const fields = [
    ["title", `{${publication.title}}`],
    ["author", `{${authors}}`],
    [publication.type === "journal" ? "journal" : publication.type === "conference" ? "booktitle" : publication.type === "chapter" ? "booktitle" : "institution", `{${publication.venue}}`],
    ["year", `{${publication.year}}`],
    ["volume", publication.volume ? `{${publication.volume}}` : ""],
    ["number", publication.issue ? `{${publication.issue}}` : ""],
    ["pages", publication.pages ? `{${publication.pages.replace(/\s*-\s*/g, "--")}}` : ""],
  ].filter(([, value]) => value);
  return `@${types[publication.type] || "misc"}{${key},\n${fields.map(([name, value]) => "  " + name.padEnd(10) + " = " + value).join(",\n")}\n}`;
}

export function renderProject({ project, themes, people, publications, projects }) {
  const theme = themeOf(themes, project.theme);
  const team = (project.team || []).map((id) => personById(people, id)).filter(Boolean);
  const pubs = byYear(publications.filter((publication) => publication.project === project.id));
  const index = projects.findIndex((item) => item.id === project.id);
  const neighbours = [
    index > 0 ? { label: "Previous project", project: projects[index - 1], align: "" } : null,
    index >= 0 && index < projects.length - 1 ? { label: "Next project", project: projects[index + 1], align: "md:text-right" } : null,
  ].filter(Boolean);

  const body = `<main id="main">
  ${breadcrumb([{ href: "research.html", label: "Research" }, { href: "research.html#projects", label: theme.name }, { label: project.title }])}
  <header class="wrap pt-10 pb-12 md:pt-14 md:pb-16">
    <p class="eyebrow">${esc(theme.name)} · ${esc(project.status)} · ${esc(project.period)}</p>
    <h1 class="text-h1 mt-6 max-w-[26ch]">${esc(project.title)}</h1>
    <p class="lede mt-7 measure-sm">${esc(project.summary)}</p>
  </header>
  <div class="wrap">
    <figure class="max-w-[920px] rounded-card border border-rule overflow-hidden shadow-card">
      ${coverPicture(project.cover, project.coverAlt, { eager: true })}
    </figure>
  </div>
  <div class="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,66ch)_minmax(16rem,1fr)] lg:gap-20">
    <div class="prose">
      <h2>Overview</h2>
      <p>${esc(project.overview)}</p>
      <h2>What we do</h2>
      <ul>${list(project.approach, (item) => `<li>${esc(item)}</li>`)}</ul>
      <h2>What we have found</h2>
      <ul>${list(project.findings, (item) => `<li>${esc(item)}</li>`)}</ul>
      <h2>Publications</h2>
${
  pubs.length
    ? `      <ul class="list-none p-0">${list(pubs, (publication) => `
        <li class="border-t border-rule pt-4 first:border-t-0 first:pt-0">
          <a class="textlink" href="publications.html">${esc(publication.title)}</a>
          <span class="block text-small muted mt-1">${esc(publication.authors)}. <cite class="italic">${esc(publication.venue)}</cite>, ${esc(publication.year)}.</span>
        </li>`)}
      </ul>`
    : `      <p>Results from this project are being written up. Check the <a class="textlink" href="publications.html">publication list</a> for earlier work.</p>`
}
    </div>
    <aside class="space-y-10 lg:sticky lg:top-28 lg:self-start">
      <section aria-labelledby="team-h">
        <h2 id="team-h" class="text-label font-semibold text-umber">Team</h2>
        <ul class="mt-4 flex flex-col gap-3">
${list(team, (person) => `          <li><a class="textlink" href="person-${esc(person.id)}.html">${esc(person.name)}</a><span class="block text-small muted">${esc(person.role)}</span></li>`)}
        </ul>
      </section>
      <section aria-labelledby="partners-h">
        <h2 id="partners-h" class="text-label font-semibold text-umber">Partners</h2>
        <p class="mt-3">${esc(project.collaborators)}</p>
      </section>
      <section aria-labelledby="funding-h">
        <h2 id="funding-h" class="text-label font-semibold text-umber">Funding</h2>
        <p class="mt-3">${esc(project.funding)}</p>
      </section>
    </aside>
  </div>
${
  neighbours.length
    ? `  <nav class="section-sm border-t border-rule" aria-label="Projects">
    <div class="wrap grid gap-6 md:grid-cols-2">
${list(neighbours, (item) => `      <a class="card card-pad card-hover block no-underline ${item.align}" href="project-${esc(item.project.id)}.html">
        <p class="eyebrow">${item.label}</p>
        <p class="mt-4 font-display text-xl leading-snug text-ink">${esc(item.project.title)}</p>
      </a>`)}
    </div>
  </nav>`
    : ""
}
</main>`;
  return { title: project.title, description: project.summary, body };
}

/* -------------------------------------------------------------- publications */

export function renderPublications({ publications, people }) {
  const sorted = byYear(publications);
  const topics = ["air", "water", "materials", "land"];
  const years = [...new Set(sorted.map((publication) => String(publication.year)))];
  const chips = list(
    [{ id: "all", name: "All themes" }, ...topics.map((id) => ({ id, name: themeName(id) }))],
    (topic) =>
      `          <button type="button" class="chip" data-filter-group="theme" data-filter="${topic.id}" aria-pressed="${topic.id === "all"}">${esc(topic.name)}</button>`
  );
  const rows = list(sorted, (publication, index) => `      <li class="grid gap-3 py-7 md:grid-cols-[5.5rem_minmax(0,1fr)]" data-filter-item="theme:${esc(publication.topic)}">
        <p class="font-display text-2xl leading-none text-umber tabular-nums md:pt-1">${esc(publication.year)}</p>
        <div>
          <p class="text-base leading-snug font-semibold text-ink">${esc(publication.title)}</p>
          <p class="mt-2 text-umber">${pubAuthors(publication, people)}</p>
          ${pubVenue(publication)}
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <span class="tag tag-outline">${esc(themeName(publication.topic))}</span>
            <span class="text-small muted">${esc(TYPE_LABEL[publication.type] || publication.type)}</span>
            <details class="group"><summary class="text-small font-semibold text-umber">BibTeX</summary><pre class="mt-3 overflow-x-auto rounded-xl bg-paper-deep p-4 font-mono text-small leading-relaxed text-ink">${esc(bibEntry(publication))}</pre></details>
          </div>
        </div>
      </li>`);

  const body = `<main id="main" data-filter-scope>
  <section class="page-hero">
    <div class="wrap">
      <p class="eyebrow">Publications</p>
      <h1 class="text-h1 mt-6 max-w-[18ch]">What we have written</h1>
      <p class="lede mt-6 measure-sm">Peer-reviewed articles, conference papers and reports from the lab, newest first. Filter by theme or search by author, title or journal.</p>
    </div>
  </section>
  <section class="section-sm" aria-labelledby="list-h">
    <div class="wrap">
      <h2 id="list-h" class="sr-only">Publication list</h2>
      <div class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div class="flex min-w-0 flex-wrap gap-2 xl:flex-1" role="group" aria-label="Filter by theme">
${chips}
        </div>
        <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:shrink-0 xl:flex-nowrap">
          <div class="w-full sm:w-auto">
            <label class="sr-only" for="pub-search">Search publications</label>
            <input class="field w-full sm:w-80" id="pub-search" type="search" placeholder="Search authors, titles, journals" autocomplete="off" data-filter-search>
          </div>
          <div>
            <label class="sr-only" for="pub-year">Filter by year</label>
            <select class="field" id="pub-year" data-filter-select="year">
              <option value="all">All years</option>
${list(years, (year) => `              <option value="${esc(year)}">${esc(year)}</option>`)}
            </select>
          </div>
        </div>
      </div>
      <p class="mt-6 text-small font-semibold text-umber" data-filter-status aria-live="polite"></p>
      <ol class="mt-4 divide-y divide-rule border-y border-rule">
${rows}
      </ol>
      <p data-filter-empty hidden class="mt-10 rounded-card border-[1.5px] border-dashed border-edge p-8 text-center muted">No publications match. Try another theme or a shorter search.</p>
      <div class="mt-10 flex flex-wrap items-center gap-4">
        <a class="btn btn-secondary" href="publications.bib" download>Download BibTeX</a>
        <p class="text-small muted">One file with every entry on this page.</p>
      </div>
    </div>
  </section>
</main>`;
  return { title: "Publications", description: "Peer-reviewed articles, conference papers and reports from the Environmental Management Laboratory.", body };
}

export function bibtexFile(publications) {
  return (
    "% Environmental Management Laboratory - sample bibliography\n% Generated from src/data/publications.mjs\n\n" +
    byYear(publications)
      .map((publication) => bibEntry(publication))
      .join("\n\n") +
    "\n"
  );
}

/* -------------------------------------------------------------------- people */

function personCard(person, { featured = false } = {}) {
  if (featured) {
    return `      <li class="sm:col-span-2 xl:col-span-3">
        <a class="card card-hover flex h-full flex-col items-center gap-6 p-7 text-center no-underline sm:flex-row sm:gap-10 sm:p-9 sm:text-left" href="person-${esc(person.id)}.html">
          <span class="avatar sm:size-44"><img src="${esc(person.portrait)}" width="288" height="288" alt="Illustrated portrait of ${esc(person.name)}"></span>
          <span class="block">
            <h3 class="font-display text-2xl leading-snug font-medium text-ink">${esc(person.name)}</h3>
            <span class="mt-2 block text-small font-semibold tracking-[0.06em] text-umber uppercase">${esc(person.role)}</span>
            <span class="mt-3 block muted">${esc(person.focus)}</span>
            <span class="link-arrow mt-6">About ${esc(shortName(person))}</span>
          </span>
        </a>
      </li>`;
  }
  return `      <li>
        <a class="card card-hover flex h-full flex-col items-center gap-5 p-7 text-center no-underline" href="person-${esc(person.id)}.html">
          <span class="avatar"><img src="${esc(person.portrait)}" width="288" height="288" loading="lazy" alt="Illustrated portrait of ${esc(person.name)}"></span>
          <span class="block">
            <h3 class="font-display text-xl leading-snug font-medium text-ink">${esc(person.name)}</h3>
            <span class="mt-2 block text-small font-semibold tracking-[0.06em] text-umber uppercase">${esc(person.role)}</span>
            <span class="mt-3 block muted">${esc(person.focus)}</span>
          </span>
        </a>
      </li>`;
}

export function renderPeople({ people, groups, alumni, projects }) {
  const sections = list(groups, (group) => {
    const members = people.filter((person) => person.group === group.id);
    if (!members.length) return "";
    return `  <section class="section-sm${group.id !== "pi" ? " border-t border-rule" : ""}" aria-labelledby="group-${esc(group.id)}">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="eyebrow">${esc(group.name)}</p>
          <h2 id="group-${esc(group.id)}" class="text-h2">${members.length === 1 ? esc(members[0].name) : esc(group.name)}</h2>
        </div>
        <p class="muted">${members.length} ${members.length === 1 ? "person" : "people"}</p>
      </div>
      <ul class="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
${list(members, (person) => personCard(person, { featured: group.id === "pi" }))}
      </ul>
    </div>
  </section>`;
  });

  const body = `<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <p class="eyebrow">People</p>
      <h1 class="text-h1 mt-6 max-w-[18ch]">The people behind the work</h1>
      <p class="lede mt-6 measure-sm">${people.length} researchers, engineers and students across ${projects.length} projects. Portraits are illustrated placeholders in this sample.</p>
    </div>
  </section>
${sections}
  <section class="section-sm border-t border-rule" aria-labelledby="alumni-h">
    <div class="wrap">
      <div class="section-head">
        <div>
          <p class="eyebrow">Alumni</p>
          <h2 id="alumni-h" class="text-h2">Where former members went</h2>
        </div>
      </div>
      <ul class="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
${list(alumni, (person) => `        <li class="border-t border-rule pt-4">
          <p class="font-display text-xl leading-snug text-ink">${esc(person.name)} <span class="font-sans text-small font-semibold text-umber">${esc(person.period)}</span></p>
          <p class="mt-1 muted">${esc(person.role)}</p>
        </li>`)}
      </ul>
    </div>
  </section>
</main>`;
  return { title: "People", description: "Meet the researchers, engineers and students of the Environmental Management Laboratory.", body };
}

export function renderPerson({ person, people, projects, publications }) {
  const name = surname(person);
  const ownPubs = byYear(
    publications.filter((publication) => new RegExp("\\b" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(publication.authors || ""))
  );
  const ownProjects = (person.projects || []).map((id) => projects.find((project) => project.id === id)).filter(Boolean);
  const ordered = [...people].sort((a, b) => (a.group === b.group ? 0 : a.group === person.group ? -1 : 1));
  const mates = ordered.filter((item) => item.id !== person.id && item.group === person.group);

  const body = `<main id="main">
  ${breadcrumb([{ href: "people.html", label: "People" }, { label: person.name }])}
  <header class="wrap pt-10 pb-12 md:pt-14 md:pb-16">
    <div class="grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-12">
      <span class="avatar size-40 md:size-52"><img src="${esc(person.portrait)}" width="288" height="288" alt="Illustrated portrait of ${esc(person.name)}"></span>
      <div>
        <p class="eyebrow">${esc(person.role)}</p>
        <h1 class="text-h1 mt-5 max-w-[20ch]">${esc(person.name)}</h1>
        <p class="mt-4 text-umber">${esc(person.title)}</p>
      </div>
    </div>
  </header>
  <div class="wrap grid gap-12 border-t border-rule py-14 md:py-20 lg:grid-cols-[minmax(0,66ch)_minmax(16rem,1fr)] lg:gap-20">
    <div class="prose">
      <h2>About</h2>
      <p>${esc(person.bio)}</p>
      <h2>Research</h2>
      <p>${esc(person.focus)}.</p>
      <ul>
${list(ownProjects, (project) => `        <li><a class="textlink" href="project-${esc(project.id)}.html">${esc(project.title)}</a></li>`)}
      </ul>
      <h2>Selected publications</h2>
${
  ownPubs.length
    ? `      <ul class="list-none p-0">${list(ownPubs.slice(0, 5), (publication) => `
        <li class="border-t border-rule pt-4 first:border-t-0 first:pt-0">
          <a class="textlink" href="publications.html">${esc(publication.title)}</a>
          <span class="block text-small muted mt-1">${esc(publication.authors)}. <cite class="italic">${esc(publication.venue)}</cite>, ${esc(publication.year)}.</span>
        </li>`)}
      </ul>`
    : `      <p>See the <a class="textlink" href="publications.html">publication list</a> for work with the lab.</p>`
}
    </div>
    <aside class="space-y-10 lg:sticky lg:top-28 lg:self-start">
      <section aria-labelledby="details-h">
        <h2 id="details-h" class="text-label font-semibold text-umber">Details</h2>
        <dl class="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3">
          <dt class="text-umber">Role</dt><dd>${esc(person.title)}</dd>
          <dt class="text-umber">Joined</dt><dd>${esc(person.joined)}</dd>
          <dt class="text-umber">E-mail</dt><dd><a class="textlink" href="mailto:${esc(person.email)}">${esc(person.email)}</a></dd>
        </dl>
      </section>
${(person.links || []).length ? `      <section aria-labelledby="links-h">
        <h2 id="links-h" class="text-label font-semibold text-umber">Elsewhere</h2>
        <ul class="mt-4 flex flex-col gap-2">
${list(person.links, (link) => `          <li><a class="textlink" href="${esc(link.url)}"${String(link.url).startsWith("http") ? ' rel="noopener" target="_blank"' : ""}>${esc(link.label)}</a></li>`)}
        </ul>
      </section>` : ""}
      <section aria-labelledby="education-h">
        <h2 id="education-h" class="text-label font-semibold text-umber">Education</h2>
        <ol class="mt-4 flex flex-col gap-2">
${list(person.education, (item) => `          <li>${esc(item)}</li>`)}
        </ol>
      </section>
${
  mates.length
    ? `      <section aria-labelledby="mates-h">
        <h2 id="mates-h" class="text-label font-semibold text-umber">Works alongside</h2>
        <ul class="mt-4 flex flex-col gap-2">
${list(mates, (mate) => `          <li><a class="textlink" href="person-${esc(mate.id)}.html">${esc(mate.name)}</a></li>`)}
        </ul>
      </section>`
    : ""
}
    </aside>
  </div>
</main>`;
  return { title: person.name, description: person.focus, body };
}
