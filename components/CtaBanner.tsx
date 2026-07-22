import Link from "next/link";
import { PHONE } from "@/lib/site";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

export default function CtaBanner() {
  return (
    <section className="grain cut-top relative overflow-hidden bg-ink">
      <div aria-hidden className="bg-blueprint absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-600/25 blur-[130px]"
      />
      <div className="relative mx-auto max-w-[1400px] px-4 pb-20 pt-24 sm:px-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand-500">
          Free Inspection · Free Maintenance · 25+ Years Warranty
        </p>
        <h2 className="display mt-5 text-[clamp(2.5rem,6vw,5.5rem)] text-white">
          Your roof.
          <br />
          <span className="text-outline">Our reputation.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href={TEL}
            className="btn-cut bg-brand-600 px-10 py-5 text-lg font-extrabold text-white transition hover:-translate-y-1 hover:bg-brand-500"
          >
            Call &amp; Text {PHONE}
          </a>
          <Link href="/contact-us/" className="group flex items-center gap-3 text-lg font-extrabold text-white">
            <span className="border-b-[3px] border-brand-600 pb-1 transition group-hover:border-white">
              Book Free Inspection
            </span>
            <span aria-hidden className="text-brand-500 transition group-hover:translate-x-2">→</span>
          </Link>
        </div>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-stone-500">
          Licensed &amp; Insured · Serving all of New York City
        </p>
      </div>
    </section>
  );
}
