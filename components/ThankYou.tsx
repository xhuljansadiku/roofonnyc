import Link from "next/link";
import { PHONE } from "@/lib/site";
import CtaBanner from "./CtaBanner";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;
const BADGES = ["Free Inspection", "Free Estimate", "25+ Years Warranty", "Licensed & Insured"];

const STEPS = [
  {
    n: "01",
    title: "We Review Your Request",
    text: "Your details land directly with our office. No call center, no middleman. We typically review new requests within a few hours.",
  },
  {
    n: "02",
    title: "We Call or Text You",
    text: "We'll reach out at the number you gave us to confirm the details and find a time that works for you.",
  },
  {
    n: "03",
    title: "Free On-Site Inspection",
    text: "We walk your roof, give you an honest read on what it needs, and leave you with a clear, written quote and no pressure to sign on the spot.",
  },
];

function Kicker({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      {text}
    </p>
  );
}

function Check() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand-600">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function ThankYou() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="grain relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-0 h-[380px] w-[520px] rounded-full bg-brand-700/20 blur-[120px]"
        />

        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>

          <Kicker text="Request Received" />
          <h1 className="display mt-5 text-[clamp(2.2rem,6vw,5rem)] text-white">
            Thank You<span className="text-brand-500">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-400">
            Your request is in. A real person from our Brooklyn office will call or text you
            shortly to schedule your free inspection.
          </p>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {BADGES.map((b) => (
              <li key={b} className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-stone-300">
                <Check />
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <a
              href={TEL}
              className="btn-cut bg-brand-600 px-9 py-4 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Call &amp; Text {PHONE}
            </a>
            <Link href="/" className="group flex items-center gap-2.5 text-base font-extrabold text-white">
              <span className="border-b-2 border-brand-600 pb-0.5 transition group-hover:border-white">
                Back to Home
              </span>
              <span aria-hidden className="text-brand-500 transition group-hover:translate-x-1.5">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ WHAT HAPPENS NEXT ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Kicker text="What Happens Next" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">Here&rsquo;s What to Expect</h2>
            <div aria-hidden className="mx-auto mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="reveal relative border-l-4 border-brand-600 pl-6">
                <div className="display text-3xl text-stone-300">{s.n}</div>
                <h3 className="display mt-2 text-xl text-stone-900">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-stone-600">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10 text-center">
            <p className="text-[15px] font-bold text-stone-600">
              Need it sooner, or have a leak that can&rsquo;t wait?
            </p>
            <a
              href={TEL}
              className="btn-cut mt-5 inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Call or Text {PHONE}
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
