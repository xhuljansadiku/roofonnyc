import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { allPosts, allCategories } from "@/lib/content";
import PostCard from "@/components/PostCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = pageMetadata("/blog/", {
  title: { absolute: "Roofing Blog | Roof On — NYC Roofing & Waterproofing Experts" },
  description:
    "Roofing tips, guides and news from Roof On — licensed NYC roofing contractors. Flat roofs, shingles, waterproofing, maintenance and more.",
});

export default function BlogPage() {
  const posts = allPosts();
  const cats = allCategories().filter((c) => c.slug !== "uncategorized");
  const [first, ...rest] = posts;

  return (
    <>
      <section className="grain relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-brand-700/25 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
          <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.3em] text-brand-500">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            Insights &amp; Guides
          </p>
          <h1 className="display mt-6 text-6xl text-white sm:text-8xl">
            The <span className="text-outline">Roofing</span> Blog
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-400">
            Tips, guides and insights from NYC roofing &amp; waterproofing experts.
          </p>
          {cats.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2.5">
              {cats.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}/`}
                  className="border border-white/15 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-stone-300 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {first && <PostCard post={first} featured />}
          {rest.map((p) => (
            <PostCard key={p.url} post={p} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
