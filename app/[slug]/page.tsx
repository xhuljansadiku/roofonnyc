import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, getSeo } from "@/lib/seo";
import { allPages, allPosts, getPageBySlug, getPostBySlug, locationPages } from "@/lib/content";
import { locationSchema } from "@/lib/schema";
import PageTemplate from "@/components/PageTemplate";
import PostTemplate from "@/components/PostTemplate";
import { postExcerpt } from "@/components/PostCard";
import About from "@/components/About";
import ThankYou from "@/components/ThankYou";
import JsonLd from "@/components/JsonLd";

// Rrugët top-level: faqet e rrënjës (lokacione, about-us, thank-you, ...) + postimet e blogut.
// blog/, services/, category/ kanë rrugë të veta statike; home shërbehet te "/".
const RESERVED = new Set(["home", "blog", "services", "category"]);

// Faqe top-level bespoke  shmangin pipeline-in gjenerik të Elementor widget-eve.
const CUSTOM_BESPOKE: Record<string, () => React.JSX.Element> = {
  "about-us": About,
  "thank-you": ThankYou,
};

export const dynamicParams = false;

export function generateStaticParams() {
  const pages = allPages()
    .filter((p) => !p.url.startsWith("/services/"))
    .map((p) => p.url.replaceAll("/", ""))
    .filter((slug) => slug && !RESERVED.has(slug));
  const posts = allPosts().map((p) => p.url.replaceAll("/", ""));
  return [...pages, ...posts].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (post) {
    const seo = getSeo(`/${slug}/`);
    const hasRealTitle = seo?.title && !seo.title.includes("%%");
    return pageMetadata(`/${slug}/`, {
      ...(hasRealTitle ? {} : { title: { absolute: `${post.title} | Roof On` } }),
      // përshkrim nga vetë teksti i artikullit kur Yoast s'kishte të vetin
      ...(seo?.description ? {} : { description: postExcerpt(post.html, 155) }),
    });
  }
  // Faqja pas formularit: s'duhet në Google (vizitat nga kërkimi do të dukeshin si kërkesa).
  if (slug === "thank-you") return pageMetadata("/thank-you/", { robots: { index: false, follow: true } });
  return pageMetadata(`/${slug}/`);
}

export default async function TopLevelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (RESERVED.has(slug)) notFound();

  const Custom = CUSTOM_BESPOKE[slug];
  if (Custom) return <Custom />;

  const post = getPostBySlug(slug);
  if (post) return <PostTemplate post={post} />;

  const page = getPageBySlug(slug);
  if (!page || page.url.startsWith("/services/")) notFound();
  const seo = getSeo(page.url);
  const isLocationPage = locationPages().some((l) => l.url === page.url);
  return (
    <>
      {isLocationPage && <JsonLd data={locationSchema(slug)} />}
      <PageTemplate page={page} fallbackH1={seo?.breadcrumb_title || page.title} />
    </>
  );
}
