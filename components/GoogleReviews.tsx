import { GOOGLE_MAPS_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/lib/site";

function Star() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="text-[#FBBC04]">
      <path fill="currentColor" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.6 6.8L12 16.9 5.8 20.4l1.6-6.8L2.2 9l6.9-.7L12 2z" />
    </svg>
  );
}

// Seksion i thjeshtë: nota nga Google + një link drejt recensioneve në profilin e biznesit.
// Nota dhe numri përditësohen me dorë te lib/site.ts.
export default function GoogleReviews() {
  return (
    <section className="bg-paper">
      <div className="reveal mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            Google Reviews
          </p>
          <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">What Our Customers Say</h2>
          <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          <p className="mt-7 max-w-xl text-[16px] leading-8 text-stone-600">
            Homeowners and property managers across Brooklyn and NYC rate Roof On{" "}
            <strong className="text-stone-900">{GOOGLE_RATING} out of 5</strong> on Google. Read what they say about our
            work, our crews, and how we handle every job from inspection to cleanup.
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 lg:items-end">
          <div className="flex items-center gap-4">
            <span className="display text-6xl text-stone-900">{GOOGLE_RATING}</span>
            <span className="flex flex-col gap-1.5">
              <span className="flex gap-0.5" aria-label={`${GOOGLE_RATING} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} />
                ))}
              </span>
              <span className="text-[13px] font-bold text-stone-600">{GOOGLE_REVIEW_COUNT} reviews on Google</span>
            </span>
          </div>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cut inline-flex items-center gap-3 bg-ink px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-600"
          >
            Read Our Reviews on Google
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
