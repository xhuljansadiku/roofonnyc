import Link from "next/link";
import { PHONE } from "@/lib/site";
import GhlForm from "./GhlForm";
import CtaBanner from "./CtaBanner";
import Marquee from "./Marquee";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;
const BADGES = ["Free Inspection", "Free Estimate", "25+ Years Warranty", "Licensed & Insured"];

const STATS = [
  { n: "2.5k+", label: "Projects Completed" },
  { n: "25+", label: "Years of Warranty" },
  { n: "84", label: "Professional Workers" },
  { n: "05", label: "Awards & Certifications" },
];

const VALUES = [
  {
    title: "Excellence",
    text: "We deliver top-quality roofing craftsmanship built to handle Brooklyn's toughest weather conditions.",
    icon: (
      <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Transparency",
    text: "You'll always know what's happening, with clear pricing, honest updates, and zero hidden costs.",
    icon: (
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z M12 15a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Teamwork",
    text: "Every project succeeds through open communication, shared goals, and genuine collaboration.",
    icon: (
      <path d="M8 12a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm8 0a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 21v-1a5 5 0 015-5h2a5 5 0 015 5v1M13 15h2a5 5 0 015 5v1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Sustainability",
    text: "We use environmentally friendly products and energy-saving solutions that protect your property and the planet.",
    icon: (
      <path d="M12 22s8-4.4 8-12.4V5l-8-3-8 3v4.6C4 17.6 12 22 12 22zM8 12s1-4 6-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

function Check() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand-600">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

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

export default function About() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/hero-rooftop.jpg"
            alt="Rooftop deck installation overlooking the Manhattan skyline"
            className="h-full w-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/50 to-transparent" />
        </div>

        <div className="relative mx-auto flex max-w-[1400px] min-w-0 flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:min-h-[80vh] lg:pb-24 lg:pt-40">
          <nav aria-label="Breadcrumb" className="reveal mb-6 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="text-stone-300">About Us</span>
          </nav>

          <div className="reveal min-w-0 max-w-2xl">
            <Kicker text="About Roof On" />
            <h1 className="display mt-5 break-words text-[clamp(1.7rem,5.5vw,4.75rem)] text-white">
              Built on Trust,
              <br />
              <span className="text-brand-500">Backed by Craft</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
              A licensed, family-owned roofing &amp; waterproofing company serving Brooklyn and all of
              NYC &mdash; built on honest work, real craftsmanship, and roofs that last.
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {BADGES.map((b) => (
                <li key={b} className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-stone-300">
                  <Check />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={TEL}
                className="btn-cut bg-brand-600 px-9 py-[18px] text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
              >
                Call &amp; Text {PHONE}
              </a>
              <a href="#quote" className="group flex items-center gap-2.5 text-base font-extrabold text-white">
                <span className="border-b-2 border-brand-600 pb-0.5 transition group-hover:border-white">
                  Get Free Inspection
                </span>
                <span aria-hidden className="text-brand-500 transition group-hover:translate-x-1.5">→</span>
              </a>
            </div>
          </div>
        </div>

        <Marquee items={BADGES} />
      </section>

      {/* ============ OUR STORY ============ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:py-32">
          <div className="reveal relative order-2 lg:order-1">
            <div aria-hidden className="absolute -left-5 -top-5 h-20 w-20 border-l-4 border-t-4 border-brand-600" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/about-crew.jpg"
              alt="Roof On crew installing a flat roof on a Brooklyn building"
              className="relative w-full object-cover [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]"
            />
          </div>
          <div className="reveal order-1 lg:order-2">
            <Kicker text="Our Story" />
            <h2 className="display mt-4 max-w-xl text-4xl text-stone-900 sm:text-5xl">
              Every Brooklyn Roof Has a Story
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-7 max-w-xl text-[16px] leading-8 text-stone-600">
              What began as a small team with a passion for honest work has grown into a trusted name
              known for reliability, craftsmanship, and care. We take pride in doing things right the
              first time, combining years of experience with modern techniques to deliver results that
              last.
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-8 text-stone-600">
              Our team shares one mission: to protect what matters most to our clients by offering
              dependable service, clear communication, and genuine dedication to excellence. Every roof
              we build or repair reflects our values &mdash; honesty, skill, and commitment to customer
              satisfaction.
            </p>
            <a
              href={TEL}
              className="btn-cut mt-8 inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Call Now
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="border-t border-stone-200">
          <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="reveal border-l-4 border-brand-600 py-1 pl-6">
                <div className="display text-4xl text-stone-900 lg:text-5xl">{s.n}</div>
                <div className="mt-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-stone-500">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OUR VALUES ============ */}
      <section className="grain relative overflow-hidden bg-ink">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="What Drives Us" />
            <h2 className="display mt-4 text-4xl text-white sm:text-5xl">Our Values</h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <div className="mt-14 grid gap-px overflow-hidden bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="group bg-ink-soft p-8 transition hover:bg-brand-600">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-500 transition group-hover:text-white">
                  {v.icon}
                </svg>
                <h3 className="display mt-5 text-xl text-white">{v.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-6 text-stone-400 transition group-hover:text-white/80">
                  {v.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="reveal">
              <h3 className="display text-2xl text-white sm:text-3xl">
                Licensed, Insured &amp; Certified Roofers
              </h3>
              <p className="mt-5 max-w-3xl text-[15px] leading-7 text-stone-400">
                When you hire Roof On, you&rsquo;re trusting a team of real roofers who&rsquo;ve spent
                years working on homes just like yours. Every crew member is licensed, insured, and
                trained to do roofing the correct way &mdash; safely, efficiently, and with care for your
                property, from the first inspection to the final walkthrough.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-4 sm:items-end">
              <a
                href={TEL}
                className="btn-cut inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
              >
                Call Now
                <span aria-hidden>→</span>
              </a>
              <a
                href="https://www.google.com/maps?cid=18255031662204915150"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm font-bold text-stone-400 transition hover:text-white"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="text-brand-500">
                  <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.6 6.8L12 16.9 5.8 20.4l1.6-6.8L2.2 9l6.9-.7L12 2z" />
                </svg>
                See our reviews on Google
                <span aria-hidden className="transition group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ QUOTE + MAP ============ */}
      <section id="quote" className="bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-28">
          <div className="mb-10 max-w-2xl">
            <Kicker text="Get Started" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Let&rsquo;s Keep Your Home Safe, Dry &amp; Worry-Free
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-6 text-[15.5px] leading-7 text-stone-600">
              Your house deserves the attention of professionals who prioritize quality and integrity.
              Whether it&rsquo;s time for a roof check, repair, or full replacement, Roof On keeps the
              process transparent and hassle-free from beginning to end &mdash; call now or schedule your
              free estimate below.
            </p>
          </div>
          <GhlForm />
          <div className="mt-3 overflow-hidden border border-stone-200 grayscale transition duration-500 hover:grayscale-0">
            <iframe
              src="https://www.google.com/maps?q=530+83rd+St,+Brooklyn,+NY+11209,+United+States&output=embed"
              title="Roof On location map"
              className="h-[440px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
