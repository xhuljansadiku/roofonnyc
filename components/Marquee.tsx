// Shirit rrëshqitës me shërbimet — element kinetik i heros
export default function Marquee({ items }: { items: string[] }) {
  const row = items.length ? items : ["NYC Roofing & Waterproofing Experts"];
  const strip = (
    <>
      {row.map((t, i) => (
        <span key={i} className="mx-7 flex items-center gap-7">
          <span className="display text-lg text-stone-500">{t}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
            <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </span>
      ))}
    </>
  );
  return (
    <div className="marquee border-y border-white/[0.07] bg-ink py-4" aria-hidden>
      <div className="marquee-track">
        <div className="flex shrink-0">{strip}</div>
        <div className="flex shrink-0">{strip}</div>
      </div>
    </div>
  );
}
