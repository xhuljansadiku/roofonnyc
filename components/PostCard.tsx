import Link from "next/link";
import { PostContent, localizeUrl, plainText } from "@/lib/content";
import Photo from "./Photo";

export function postExcerpt(html: string, len = 150): string {
  const plain = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return plain.length > len ? plain.slice(0, len).replace(/\s\S*$/, "") + "…" : plain;
}

export function readingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default function PostCard({ post, featured }: { post: PostContent; featured?: boolean }) {
  const img = localizeUrl(post.featured_image);
  const cats = post.categories.filter((c) => c.slug !== "uncategorized");
  return (
    <Link
      href={post.url}
      className={`group flex flex-col overflow-hidden border border-stone-200 bg-white transition duration-300 hover:border-ink ${featured ? "sm:col-span-2 lg:flex-row" : ""}`}
    >
      {img && (
        <div className={`relative overflow-hidden ${featured ? "lg:w-1/2" : ""}`}>
          <Photo
            sizes="(max-width: 768px) 100vw, 50vw"
            src={img}
            alt={post.title}
            loading="lazy"
            className={`w-full object-cover transition duration-700 group-hover:scale-105 ${featured ? "h-full min-h-[280px]" : "aspect-[16/9]"}`}
          />
          <div aria-hidden className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-brand-600 transition duration-300 group-hover:scale-x-100" />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-7 ${featured ? "lg:p-10" : ""}`}>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {cats.map((c) => (
            <span key={c.slug} className="bg-brand-600/10 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-brand-700">
              {c.name}
            </span>
          ))}
          <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-stone-400">
            {readingMinutes(post.html)} min read
          </span>
        </div>
        <h2 className={`display leading-tight text-stone-900 transition group-hover:text-brand-600 ${featured ? "text-3xl" : "text-xl"}`}>
          {plainText(post.title)}
        </h2>
        <p className="mt-3.5 flex-1 text-[15px] leading-7 text-stone-600">
          {postExcerpt(post.html, featured ? 220 : 120)}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-5">
          <time dateTime={post.date} className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-stone-400">
            {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
          </time>
          <span aria-hidden className="font-extrabold text-brand-600 transition group-hover:translate-x-1.5">→</span>
        </div>
      </div>
    </Link>
  );
}
