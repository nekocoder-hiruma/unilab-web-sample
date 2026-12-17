#!/usr/bin/env node
/* Assemble every page of the site from src/ into the project root.
   Usage: node build.mjs            (also run by `npm run build` and `npm run dev`) */

import { readFile, writeFile, readdir, unlink, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE_NAME = "Environmental Management Laboratory";
const NAV = [
  ["research", "Research"],
  ["publications", "Publications"],
  ["people", "People"],
  ["achievements", "Achievements"],
  ["news", "News"],
  ["join", "Join us"],
  ["about", "About"],
];
const DEFAULT_GROUPS = [
  { id: "pi", name: "Principal investigator" },
  { id: "staff", name: "Research staff" },
  { id: "postdoc", name: "Postdoctoral researchers" },
  { id: "phd", name: "PhD students" },
  { id: "msc", name: "Master's students" },
];

const exists = (file) => existsSync(path.join(ROOT, file));
const read = (file) => readFile(path.join(ROOT, file), "utf8");

/* ------------------------------------------------------------------ inputs */

async function loadModule(file) {
  if (!exists(file)) return null;
  try {
    return await import(pathToFileURL(path.join(ROOT, file)).href + "?t=" + Date.now());
  } catch (error) {
    console.warn(`! Could not load ${file}: ${error.message}`);
    return null;
  }
}

async function loadData() {
  const [projects, people, publications, news, achievements] = await Promise.all(
    ["projects", "people", "publications", "news", "achievements"].map((name) => loadModule(`src/data/${name}.mjs`))
  );
  return {
    themes: projects?.themes ?? [],
    researchIntro: projects?.researchIntro ?? {
      heading: "Research",
      lede: "Sample content is still being written for this page.",
    },
    projects: projects?.projects ?? [],
    people: people?.people ?? [],
    groups: people?.groups ?? DEFAULT_GROUPS,
    alumni: people?.alumni ?? [],
    publications: publications?.publications ?? [],
    posts: news?.posts ?? [],
    awards: achievements?.awards ?? [],
    grants: achievements?.grants ?? [],
    media: achievements?.media ?? [],
    milestones: achievements?.milestones ?? [],
  };
}

function parseFragment(html) {
  const match = html.match(/^\s*<!--page\s*\n([\s\S]*?)-->/);
  if (!match) return { meta: {}, body: html.trim() };
  const meta = {};
  for (const line of match[1].split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0) meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { meta, body: html.slice(match[0].length).trim() };
}

/* ------------------------------------------------------------------ layout */

function navHtml(active) {
  return NAV.map(([key, label]) => {
    const current = key === active ? ' aria-current="page"' : "";
    return `          <li><a href="${key}.html"${current}>${label}</a></li>`;
  }).join("\n");
}

function titleFor(meta) {
  const title = meta.title || "Untitled page";
  return title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
}

/* --------------------------------------------------------------------- lint */

const FORBIDDEN_COLOUR = /(?:bg|text|border|ring|from|via|to|fill|stroke|decoration|divide|outline|accent|caret)-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|white|black|leaf|navy)(?:-\d{2,3})?\b/;
const FORBIDDEN_HEX = /(?:bg|text|border|ring|fill|stroke|decoration|shadow)-\[#/i;

function lintSite(pages) {
  const warnings = [];
  const mains = new Map();
  const ids = new Map();
  for (const [file, html] of pages) {
    const start = html.indexOf("<main");
    const end = html.indexOf("</main>");
    const main = start >= 0 && end > start ? html.slice(start, end) : html;
    mains.set(file, main);
    ids.set(file, new Set([...main.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])));
  }
  for (const [file, main] of mains) {
    const issues = [];
    const h1s = (main.match(/<h1\b/g) || []).length;
    if (h1s !== 1) issues.push(`${h1s} <h1> inside <main>`);
    if (/<(?:html|head|body)\b[\s>]/i.test(main)) issues.push("fragment contains document-level tags");
    if (/\sstyle="/i.test(main)) issues.push("inline style attribute");
    const small = main.match(/\btext-(?:xs|sm)\b/g);
    if (small) issues.push(`too-small text: ${[...new Set(small)].join(", ")}`);
    const colours = main.match(new RegExp(FORBIDDEN_COLOUR, "gi"));
    if (colours) issues.push(`off-palette colours: ${[...new Set(colours)].join(", ")}`);
    if (FORBIDDEN_HEX.test(main)) issues.push("arbitrary hex colour");
    const noAlt = main.match(/<img\b(?![^>]*\balt=)[^>]*>/gi);
    if (noAlt) issues.push(`${noAlt.length} <img> without alt`);
    const loose = main.match(/\{\{[\w:-]+\}\}/g);
    if (loose) issues.push(`unreplaced placeholder: ${[...new Set(loose)].join(", ")}`);
    const order = [...main.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
    for (let i = 1; i < order.length; i++) {
      if (order[i] - order[i - 1] > 1) {
        issues.push(`heading level jumps from h${order[i - 1]} to h${order[i]}`);
        break;
      }
    }
    for (const match of main.matchAll(/\bhref="([^"]+)"/g)) {
      const href = match[1];
      if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(href) || /^(?:mailto|tel):/i.test(href)) continue;
      const hash = href.indexOf("#");
      const target = hash < 0 ? href : href.slice(0, hash);
      const anchor = hash < 0 ? "" : href.slice(hash + 1);
      if (target) {
        if (!/\.(?:html|bib|css|js|png|webp|woff2|svg|pdf|txt)$/i.test(target)) {
          issues.push(`unexpected link target: ${href}`);
          continue;
        }
        const present = /\.html$/i.test(target) ? pages.has(target) : exists(target);
        if (!present) {
          issues.push(`broken link: ${href}`);
          continue;
        }
      }
      if (anchor) {
        const where = target && target !== file ? ids.get(target) : ids.get(file);
        if (where && !where.has(anchor)) issues.push(`broken anchor: ${href}`);
      }
    }
    for (const issue of issues) warnings.push(`${file}: ${issue}`);
  }
  return warnings;
}

/* ------------------------------------------------------------------- build */

export async function build({ log = console.log } = {}) {
  const data = await loadData();
  const pagesA = await loadModule("src/render/pages-a.mjs");
  const pagesB = await loadModule("src/render/pages-b.mjs");
  if (!pagesA) throw new Error("src/render/pages-a.mjs is missing or broken");

  const layout = await read("src/layout.html");
  const [notice, header, footer] = await Promise.all([
    read("src/partials/notice.html"),
    read("src/partials/header.html"),
    read("src/partials/footer.html"),
  ]);
  const year = String(new Date().getFullYear());

  const pages = []; // { file, title, description, nav, html }

  for (const name of (await readdir(path.join(ROOT, "src/pages"))).filter((f) => f.endsWith(".html")).sort()) {
    const { meta, body } = parseFragment(await read(`src/pages/${name}`));
    pages.push({ file: name, title: titleFor(meta), description: meta.description || "", nav: meta.nav ?? "none", html: body });
  }

  const add = (file, view, nav) => {
    if (view?.body) pages.push({ file, title: view.title ? `${view.title} · ${SITE_NAME}` : SITE_NAME, description: view.description || "", nav, html: view.body });
  };

  pages.push({
    file: "research.html",
    title: `Research · ${SITE_NAME}`,
    description: data.researchIntro.lede,
    nav: "research",
    html: pagesA.renderResearch(data).body,
  });
  for (const project of data.projects) add(`project-${project.id}.html`, pagesA.renderProject({ project, ...data }), "research");
  pages.push({
    file: "publications.html",
    title: `Publications · ${SITE_NAME}`,
    description: "Peer-reviewed articles, conference papers and reports from the lab.",
    nav: "publications",
    html: pagesA.renderPublications(data).body,
  });
  pages.push({ file: "people.html", title: `People · ${SITE_NAME}`, description: "Meet the lab.", nav: "people", html: pagesA.renderPeople(data).body });
  for (const person of data.people) add(`person-${person.id}.html`, pagesA.renderPerson({ person, ...data }), "people");
  if (pagesB) {
    add("achievements.html", pagesB.renderAchievements(data), "achievements");
    add("news.html", pagesB.renderNews({ posts: data.posts }), "news");
    for (const post of data.posts) add(`news-${post.id}.html`, pagesB.renderArticle({ post }), "news");
  } else {
    log("! src/render/pages-b.mjs not available yet: achievements and news pages skipped");
  }

  const partials = {
    "theme-cards": pagesA.partialThemeCards,
    "featured-projects": pagesA.partialFeaturedProjects,
    "latest-publications": pagesA.partialLatestPublications,
    "latest-news": pagesA.partialLatestNews,
    "people-preview": pagesA.partialPeoplePreview,
  };
  const counts = {
    projects: data.projects.length,
    people: data.people.length,
    publications: data.publications.length,
    news: data.posts.length,
  };
  const fill = (html) =>
    html
      .replace(/\{\{count:(\w+)\}\}/g, (_, key) => String(counts[key] ?? 0))
      .replace(/\{\{partial:([\w-]+)\}\}/g, (_, name) => {
        if (!partials[name]) throw new Error(`Unknown partial: ${name}`);
        return partials[name](data);
      });

  const written = new Map();
  for (const page of pages) {
    const html = layout
      .replaceAll("{{title}}", page.title ?? "")
      .replaceAll("{{description}}", page.description)
      .replaceAll("{{notice}}", notice)
      .replaceAll("{{header}}", header.replaceAll("{{nav}}", navHtml(page.nav)))
      .replaceAll("{{footer}}", footer.replaceAll("{{year}}", year))
      .replaceAll("{{content}}", fill(page.html));
    written.set(page.file, html);
  }

  for (const [file, html] of written) await writeFile(path.join(ROOT, file), html, "utf8");
  if (data.publications.length) await writeFile(path.join(ROOT, "publications.bib"), pagesA.bibtexFile(data.publications), "utf8");

  // Remove generated detail pages that no longer have data behind them.
  for (const name of await readdir(ROOT)) {
    if (/^(?:project|person|news)-[\w-]+\.html$/.test(name) && !written.has(name)) await unlink(path.join(ROOT, name));
  }

  // Report
  const warnings = lintSite(written);
  log(`Built ${written.size} pages, ${data.projects.length} projects, ${data.people.length} people, ${data.publications.length} publications, ${data.posts.length} news.`);
  for (const warning of warnings) log("  ~ " + warning);
  return { pages: written, data, warnings };
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) {
  build().catch((error) => {
    console.error("Build failed:", error.message);
    process.exit(1);
  });
}
