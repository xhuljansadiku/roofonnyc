import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, getSeo } from "@/lib/seo";
import { servicePages, getPageBySlug, plainText } from "@/lib/content";
import PageTemplate from "@/components/PageTemplate";
import FlatRoofPage from "@/components/services/FlatRoofPage";
import ServiceTemplate from "@/components/services/ServiceTemplate";
import { SERVICE_CONTENT } from "@/lib/service-content";

export const dynamicParams = false;

// Faqja e parë bespoke, e ndërtuar dhe miratuar veçmas si "model".
const CUSTOM_BESPOKE: Record<string, () => React.JSX.Element> = {
  "flat-roof-installation-repair": FlatRoofPage,
};

export function generateStaticParams() {
  return servicePages().map((p) => ({ slug: p.url.replace("/services/", "").replaceAll("/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`/services/${slug}/`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const Custom = CUSTOM_BESPOKE[slug];
  if (Custom) return <Custom />;

  const config = SERVICE_CONTENT[slug];
  if (config) {
    const page = getPageBySlug(slug);
    const seo = getSeo(`/services/${slug}/`);
    const breadcrumb = seo?.breadcrumb_title || page?.title || config.h1.join(" ");
    return <ServiceTemplate config={config} breadcrumb={plainText(breadcrumb)} />;
  }

  const page = getPageBySlug(slug);
  if (!page || !page.url.startsWith("/services/")) notFound();
  const seo = getSeo(page.url);
  return <PageTemplate page={page} fallbackH1={seo?.breadcrumb_title || page.title} />;
}
