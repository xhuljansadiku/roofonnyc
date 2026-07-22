import fs from "fs";
import path from "path";
import { SITE_URL } from "./site";

// ---- Tipet e përmbajtjes së migruar nga WordPress (content/) ----

export type Widget = {
  widget: string;
  text?: string;
  tag?: string;
  html?: string;
  link?: string;
  src?: string;
  alt?: string;
  title?: string;
  description?: string;
  content?: string;
  editor?: string;
  name?: string;
  job?: string;
  number?: string;
  prefix?: string;
  suffix?: string;
  shortcode?: string;
  address?: string;
  url?: string;
  images?: { src: string; alt: string }[];
  items?: { title?: string; html?: string; text?: string; link?: string }[];
};

export type PageContent = {
  url: string;
  id: number;
  title: string;
  date: string;
  modified: string;
  elementor?: Widget[];
  html?: string;
  featured_image?: string;
};

export type PostContent = PageContent & {
  categories: { name: string; slug: string }[];
  html: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

let altMap: Record<string, string> | null = null;
export function getAltText(originalUrl: string): string | undefined {
  if (!altMap) altMap = readJson<Record<string, string>>(path.join(CONTENT_DIR, "alt-text.json"));
  return altMap[originalUrl];
}

/** Konverton URL-të absolute të WP-së në path lokal (imazhet janë te public/wp-content/uploads). */
export function localizeUrl(url: string | undefined): string | undefined {
  if (!url) return url;
  return url.replace(`${SITE_URL}/wp-content`, "/wp-content");
}

/** Dekodon entitetet HTML për tekst të thjeshtë (jo HTML) — WP i ruante titujt me &amp;, &#8217; etj. */
const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&#038;": "&",
  "&#8211;": "–",
  "&#8212;": "—",
  "&#8216;": "'",
  "&#8217;": "'",
  "&#8220;": "“",
  "&#8221;": "”",
  "&#8230;": "…",
  "&nbsp;": " ",
  "&quot;": '"',
  "&#039;": "'",
};
export function plainText(s?: string): string {
  if (!s) return "";
  return s.replace(/&[a-z]+;|&#\d+;/gi, (m) => ENTITIES[m.toLowerCase()] ?? m).trim();
}

/** Lokalizon të gjitha URL-të e brendshme brenda HTML-së së migruar (imazhe + linke). */
export function localizeHtml(html: string): string {
  return html
    .replaceAll(`${SITE_URL}/wp-content`, "/wp-content")
    .replaceAll(`${SITE_URL}/`, "/")
    .replaceAll("http://roofonnyc.com/", "/");
}

export function getPageBySlug(slug: string): PageContent | undefined {
  const file = path.join(CONTENT_DIR, "pages", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  return readJson<PageContent>(file);
}

export function getPostBySlug(slug: string): PostContent | undefined {
  const file = path.join(CONTENT_DIR, "posts", `${slug}.json`);
  if (!fs.existsSync(file)) return undefined;
  return readJson<PostContent>(file);
}

export function allPages(): PageContent[] {
  const dir = path.join(CONTENT_DIR, "pages");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => readJson<PageContent>(path.join(dir, f)));
}

export function allPosts(): PostContent[] {
  const dir = path.join(CONTENT_DIR, "posts");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => readJson<PostContent>(path.join(dir, f)))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function allCategories(): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of allPosts()) {
    for (const c of p.categories) {
      const cur = map.get(c.slug) || { name: plainText(c.name), slug: c.slug, count: 0 };
      cur.count++;
      map.set(c.slug, cur);
    }
  }
  return [...map.values()];
}

/** Faqet e shërbimeve (fëmijët e /services/). */
export function servicePages(): PageContent[] {
  return allPages().filter((p) => p.url.startsWith("/services/") && p.url !== "/services/");
}

/** Faqet e lokacioneve (top-level, që mbarojnë me -ny/ ose përmbajnë emër zone). */
export function locationPages(): PageContent[] {
  return allPages().filter((p) => /-(ny|nyc)\/$/.test(p.url) && !p.url.startsWith("/services/"));
}
