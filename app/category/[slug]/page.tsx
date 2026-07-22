import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import { allCategories, allPosts } from "@/lib/content";
import PostCard from "@/components/PostCard";
import CtaBanner from "@/components/CtaBanner";

export const dynamicParams = false;

export function generateStaticParams() {
  return allCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = allCategories().find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: { absolute: `${cat.name} Archives | Roof On` },
    description: `Articles about ${cat.name.toLowerCase()} from Roof On — NYC roofing & waterproofing experts.`,
    alternates: { canonical: `${SITE_URL}/category/${slug}/` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = allCategories().find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = allPosts().filter((p) => p.categories.some((c) => c.slug === slug));

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-brand-700/25 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <Link href="/blog/" className="transition hover:text-white">Blog</Link>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="text-stone-300">{cat.name}</span>
          </nav>
          <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand-500">Category</p>
          <h1 className="display mt-5 text-5xl text-white sm:text-7xl">{cat.name}</h1>
          <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
            {posts.length} article{posts.length === 1 ? "" : "s"}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.url} post={p} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
