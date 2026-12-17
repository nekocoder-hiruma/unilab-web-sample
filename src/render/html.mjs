/* Small helpers shared by the render templates. */

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escape text for safe insertion into HTML. */
export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ENTITIES[ch]);
}

/** Map items to HTML strings and join them with new lines. Returns "" for an empty list. */
export function list(items, render) {
  return (items || []).map(render).join("\n");
}

/** Find a theme by id, falling back to a harmless placeholder. */
export function themeOf(themes, id) {
  return (themes || []).find((theme) => theme.id === id) || { id, name: id, blurb: "" };
}

/** "2026-11-18" -> "18 November 2026" */
export function fmtDate(iso) {
  const date = new Date(String(iso) + "T00:00:00Z");
  if (Number.isNaN(date.getTime())) return esc(iso);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Cover image sources for a cover name such as "air". */
export function coverSrc(name, width) {
  return "assets/img/covers/" + encodeURIComponent(name) + "-" + width + ".webp";
}

export const coverPicture = (name, alt, { eager = false } = {}) =>
  `<img class="aspect-[16/9] w-full object-cover"${eager ? "" : ' loading="lazy"'} decoding="async" width="1344" height="756" src="${coverSrc(name, 1344)}" srcset="${coverSrc(name, 672)} 672w, ${coverSrc(name, 1344)} 1344w" sizes="(min-width: 1280px) 720px, (min-width: 768px) 50vw, 100vw" alt="${esc(alt)}">`;

/** Sort records with a "date" field, newest first (copy). */
export function newest(records) {
  return [...(records || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

/** Sort records with a "year" field, newest first (copy). */
export function byYear(records) {
  return [...(records || [])].sort((a, b) => Number(b.year) - Number(a.year));
}
