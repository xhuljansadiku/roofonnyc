import { PHONE } from "@/lib/site";
import QuoteForm from "./QuoteForm";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

// Seksioni i lead-eve: paneli i markës + formulari native me dizajnin tonë.
// Lead-et përcillen te GoHighLevel përmes /api/lead → GHL inbound webhook.
export default function GhlForm() {
  return (
    <div className="my-10 grid overflow-hidden border border-stone-200 bg-white lg:grid-cols-[0.85fr_1.15fr]">
      {/* Paneli ynë i markës */}
      <div className="grain relative flex flex-col justify-between gap-10 bg-ink p-9 lg:p-12">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div className="relative">
          <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            Free Inspection
          </p>
          <h3 className="display mt-4 text-4xl text-white">
            Get your <span className="text-brand-500">free quote</span>
          </h3>
          <p className="mt-5 max-w-sm text-[15px] leading-7 text-stone-400">
            Tell us about your roof — we&apos;ll get back to you fast with a free inspection and a
            clear, honest estimate.
          </p>
          <ul className="mt-7 space-y-3">
            {["Free Inspection & Maintenance", "25+ Years Warranty", "Licensed & Insured"].map((b) => (
              <li key={b} className="flex items-center gap-3 text-[13px] font-extrabold uppercase tracking-[0.08em] text-stone-300">
                <span className="flex h-5 w-5 items-center justify-center bg-brand-600">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
            Prefer to talk now?
          </p>
          <a href={TEL} className="display mt-2 block text-3xl text-white transition hover:text-brand-400">
            {PHONE}
          </a>
        </div>
      </div>

      {/* Formulari native */}
      <QuoteForm />
    </div>
  );
}
