import Link from "next/link";
import { PostContent, localizeHtml, localizeUrl, plainText } from "@/lib/content";
import { readingMinutes } from "./PostCard";
import CtaBanner from "./CtaBanner";
import Photo from "./Photo";

export default function PostTemplate({ post }: { post: PostContent }) {
  const img = localizeUrl(post.featured_image);
  const cats = post.categories.filter((c) => c.slug !== "uncategorized");
  return (
    <>
      <article>
        <header className="grain cut-bottom relative overflow-hidden bg-ink text-white">
          <div aria-hidden className="bg-blueprint absolute inset-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-brand-700/25 blur-[130px]"
          />
          <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-14 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <Link href="/blog/" className="transition hover:text-white">Blog</Link>
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              {cats.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}/`}
                  className="bg-brand-600 px-3.5 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-brand-500"
                >
                  {c.name}
                </Link>
              ))}
              <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-stone-500">
                {readingMinutes(post.html)} min read
              </span>
            </div>
            <h1 className="display mt-6 max-w-4xl text-4xl text-white sm:text-6xl">{plainText(post.title)}</h1>
            <time dateTime={post.date} className="mt-7 block text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
              {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </time>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {img && (
            <div className="relative z-10 -mt-10">
              <Photo
                sizes="(max-width: 1024px) 100vw, 1024px"
                src={img}
                alt={post.title}
                className="w-full object-cover [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]"
              />
            </div>
          )}
          <div
            className="prose-migrated mx-auto max-w-3xl py-14 text-stone-700"
            dangerouslySetInnerHTML={{ __html: localizeHtml(post.html) }}
          />
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
