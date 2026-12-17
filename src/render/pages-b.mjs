/* Render templates for the achievements page, the news listing and news articles. */

import { esc, list, fmtDate, newest, byYear, coverPicture } from "./html.mjs";

export function renderAchievements({ awards, grants, media, milestones }) {
  const timeline = byYear(milestones).reverse();
  const last = timeline.length - 1;

  const body = `<main id="main">
<div class="page-hero">
<div class="wrap">
<p class="eyebrow">Achievements</p>
<h1 class="text-h1 mt-6 max-w-[18ch]">Recognised work, funded work, and the moments in between.</h1>
<p class="lede mt-6 measure-sm">Awards, funded grants and press coverage mark the lab's progress since it opened in 2018.</p>
</div>
</div>
<section class="section-sm">
<div class="wrap">
<div class="section-head">
<div>
<p class="eyebrow">Awards</p>
<h2 class="text-h2">Awards and honours</h2>
</div>
</div>
<div class="card overflow-x-auto">
<table class="table">
<caption class="sr-only">Awards and honours received by members of the lab</caption>
<thead>
<tr>
<th scope="col">Year</th>
<th scope="col">Award</th>
<th scope="col">Awarded by</th>
<th scope="col">Recipient(s)</th>
</tr>
</thead>
<tbody>
${list(awards, (award) => `<tr>
<td>${esc(award.year)}</td>
<td>${esc(award.title)}</td>
<td>${esc(award.by)}</td>
<td>${esc(award.who)}</td>
</tr>`)}
</tbody>
</table>
</div>
</div>
</section>
<section class="section-sm border-t border-rule">
<div class="wrap">
<div class="section-head">
<div>
<p class="eyebrow">Funding</p>
<h2 class="text-h2">Research grants</h2>
</div>
</div>
<div class="card overflow-x-auto">
<table class="table">
<caption class="sr-only">Research grants held by the lab, with period, funder, role and amount</caption>
<thead>
<tr>
<th scope="col">Period</th>
<th scope="col">Grant</th>
<th scope="col">Funder</th>
<th scope="col">Role</th>
<th scope="col" class="num">Amount</th>
</tr>
</thead>
<tbody>
${list(grants, (grant) => `<tr>
<td class="whitespace-nowrap">${esc(grant.period)}</td>
<td>${esc(grant.title)}</td>
<td>${esc(grant.funder)}</td>
<td>${esc(grant.role)}</td>
<td class="num">${esc(grant.amount)}</td>
</tr>`)}
</tbody>
</table>
</div>
</div>
</section>
<section class="section-sm border-t border-rule">
<div class="wrap">
<div class="section-head">
<div>
<p class="eyebrow">Media</p>
<h2 class="text-h2">In the media</h2>
</div>
</div>
<ol class="divide-y divide-rule border-y border-rule">
${list(media, (item) => {
    const headline = item.url
      ? `<a class="textlink" href="${esc(item.url)}">${esc(item.title)}</a>`
      : esc(item.title);
    return `<li class="grid gap-2 py-6 md:grid-cols-[11rem_minmax(0,1fr)]">
<p class="text-small font-semibold text-umber tabular-nums">${fmtDate(item.date)}</p>
<div>
<span class="tag">${esc(item.outlet)}</span>
<p class="text-base font-semibold text-ink mt-3">${headline}</p>
</div>
</li>`;
  })}
</ol>
</div>
</section>
<section class="section-sm border-t border-rule">
<div class="wrap">
<div class="section-head">
<div>
<p class="eyebrow">Since 2018</p>
<h2 class="text-h2">How the lab grew</h2>
</div>
</div>
<ol class="relative ml-2 border-l border-rule-strong">
${list(timeline, (m, i) => `<li class="relative pl-8${i === last ? " pb-0" : " pb-10"}">
<span class="absolute top-2 -left-[7px] size-3.5 rounded-full bg-salmon ring-4 ring-paper" aria-hidden="true"></span>
<p class="font-display text-2xl text-umber tabular-nums">${esc(m.year)}</p>
<p class="mt-2 measure">${esc(m.text)}</p>
</li>`)}
</ol>
</div>
</section>
</main>`;

  return {
    title: "Achievements",
    description: "Awards and honours, research grants, media coverage and milestones of the Environmental Management Laboratory.",
    body
  };
}

export function renderNews({ posts }) {
  const sorted = newest(posts);
  const featured = sorted.find((post) => post.image) || null;
  const rest = featured ? sorted.filter((post) => post !== featured) : sorted;
  const note = '<p class="mt-8 text-small text-umber">Lab members can send news items to eml@example.edu.</p>';

  const hero = `<div class="page-hero">
<div class="wrap">
<p class="eyebrow">News</p>
<h1 class="text-h1 mt-6 max-w-[18ch]">News from the lab</h1>
<p class="lede mt-6 measure-sm">Project milestones, awards, people news and field notes from the lab, newest first.</p>
</div>
</div>
`;

  const featuredSection = featured ? `<section class="section-sm">
<div class="wrap">
<a class="card card-hover group grid overflow-hidden no-underline md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" href="news-${esc(featured.id)}.html">
<div>
<img class="h-full min-h-64 w-full object-cover" src="assets/img/covers/${esc(featured.image)}-1344.webp" srcset="assets/img/covers/${esc(featured.image)}-672.webp 672w, assets/img/covers/${esc(featured.image)}-1344.webp 1344w" width="1344" height="756" loading="lazy" alt="${esc("Illustration for the news story: " + featured.title)}">
</div>
<div class="card-pad flex flex-col gap-4 justify-center">
<p class="text-small font-semibold text-umber tabular-nums">${fmtDate(featured.date)}</p>
<h2 class="text-h2">${esc(featured.title)}</h2>
<p class="muted">${esc(featured.excerpt)}</p>
<span class="link-arrow">Read more</span>
</div>
</a>
</div>
</section>
` : "";

  const listSection = sorted.length ? `<section class="section-sm border-t border-rule">
<div class="wrap">
${rest.length ? `<ol class="divide-y divide-rule border-y border-rule">
${list(rest, (post) => `<li class="py-7">
<div class="grid gap-3 md:grid-cols-[11rem_minmax(0,1fr)]">
<p class="text-small font-semibold text-umber tabular-nums">${fmtDate(post.date)}</p>
<div>
<span class="tag">${esc(post.tag)}</span>
<h2 class="mt-3 text-h3"><a class="textlink" href="news-${esc(post.id)}.html">${esc(post.title)}</a></h2>
<p class="mt-2 muted">${esc(post.excerpt)}</p>
</div>
</div>
</li>`)}
</ol>
${note}` : note}
</div>
</section>
` : `<section class="section-sm">
<div class="wrap">
<p class="muted">There is no lab news yet. When a project reaches a milestone or a member is recognised, the story will appear here first.</p>
${note}
</div>
</section>
`;

  return {
    title: "News",
    description: "News and updates from the Environmental Management Laboratory: projects, awards, people and events.",
    body: `<main id="main">
${hero}
${featuredSection}${listSection}</main>`
  };
}

export function renderArticle({ post }) {
  const crumb = post.title.length > 48 ? post.title.slice(0, 48) + "\u2026" : post.title;
  const cover = post.image ? `<div class="wrap">
<figure class="max-w-[920px] rounded-card border border-rule overflow-hidden">
${coverPicture(post.image, "Illustration for this news item")}
</figure>
</div>
` : "";
  const prose = list(post.body, (block) =>
    block.startsWith("## ") ? `<h2>${esc(block.slice(3))}</h2>` : `<p>${esc(block)}</p>`
  );

  const body = `<main id="main">
<nav class="wrap pt-8" aria-label="Breadcrumb">
<ol class="flex flex-wrap items-center gap-2 text-small text-umber">
<li><a class="textlink" href="news.html">News</a></li>
<li aria-hidden="true">/</li>
<li aria-current="page">${esc(crumb)}</li>
</ol>
</nav>
<header class="wrap pt-10 pb-12 md:pt-14 md:pb-16">
<p class="flex flex-wrap items-center gap-3">
<span class="tag">${esc(post.tag)}</span>
<span class="text-small font-semibold text-umber tabular-nums">${fmtDate(post.date)}</span>
</p>
<h1 class="text-h1 mt-6 max-w-[26ch]">${esc(post.title)}</h1>
<p class="lede mt-7 measure-sm">${esc(post.excerpt)}</p>
</header>
${cover}<div class="wrap py-14 md:py-20 lg:grid lg:grid-cols-[minmax(0,66ch)_minmax(16rem,1fr)] lg:gap-16">
<article class="prose">
${prose}
</article>
</div>
<nav class="section-sm border-t border-rule" aria-label="News">
<div class="wrap">
<div class="section-head">
<a class="link-arrow" href="news.html">Back to all news</a>
</div>
</div>
</nav>
</main>`;

  return {
    title: post.title,
    description: post.excerpt,
    body
  };
}
