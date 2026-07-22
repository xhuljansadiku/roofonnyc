import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getPageBySlug } from "@/lib/content";
import PageTemplate from "@/components/PageTemplate";

export const metadata: Metadata = pageMetadata("/services/");

export default function ServicesPage() {
  const page = getPageBySlug("services");
  if (!page) notFound();
  return <PageTemplate page={page} fallbackH1="Our Roofing Services" />;
}
