import Link from "next/link";

export default function RelatedLinks({
  kicker,
  title,
  items,
}: {
  kicker: string;
  title: string;
  items: { label: string; href: string }[];
}) {
  if (!items.length) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:py-20">
        <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
          {kicker}
        </p>
        <h2 className="display mt-4 text-2xl text-stone-900 sm:text-3xl">{title}</h2>
        <div aria-hidden className="mt-5 h-1 w-14 bg-brand-600" />

        <ul className="mt-8 flex flex-wrap gap-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-block border border-stone-200 px-4 py-2.5 text-[13.5px] font-bold text-stone-700 transition hover:border-brand-600 hover:bg-brand-600 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
