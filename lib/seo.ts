import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "./site";
import seoData from "./data/seo-metadata.json";

type SeoEntry = {
  object_type: string | null;
  sub_type: string | null;
  title: string | null;
  description: string | null;
  breadcrumb_title: string | null;
  post_status: string | null;
};

const data = seoData as Record<string, SeoEntry>;

/** Kthen metadata-n e migruar nga Yoast për një path (p.sh. "/queens-ny/"). */
export function getSeo(path: string): SeoEntry | undefined {
  const normalized = path.endsWith("/") ? path : `${path}/`;
  return data[`${SITE_URL}${normalized}`];
}

/** Ndërton objektin Metadata të Next.js nga të dhënat e migruara Yoast. */
export function pageMetadata(path: string, overrides: Partial<Metadata> = {}): Metadata {
  const seo = getSeo(path);
  const normalized = path.endsWith("/") ? path : `${path}/`;
  return {
    title: seo?.title && !seo.title.includes("%%") ? { absolute: seo.title } : SITE_NAME,
    description: seo?.description || undefined,
    alternates: { canonical: `${SITE_URL}${normalized}` },
    ...overrides,
  };
}

/** Të gjitha URL-të publish të sitit të vjetër — për sitemap dhe kontroll pariteti. */
export function publishedPaths(): string[] {
  return Object.entries(data)
    .filter(([, v]) => v.post_status === "publish")
    .map(([url]) => url.replace(SITE_URL, ""));
}
