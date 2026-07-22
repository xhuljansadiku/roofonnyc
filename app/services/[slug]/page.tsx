import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, getSeo } from "@/lib/seo";
import { servicePages, getPageBySlug } from "@/lib/content";
import PageTemplate from "@/components/PageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages().map((p) => ({ slug: p.url.replace("/services/", "").replaceAll("/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`/services/${slug}/`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page || !page.url.startsWith("/services/")) notFound();
  const seo = getSeo(page.url);
  return <PageTemplate page={page} fallbackH1={seo?.breadcrumb_title || page.title} />;
}
